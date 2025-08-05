const express = require('express')
const app = express()
const bodyParser = require('body-parser')
const httpServer = require('http').Server(app)
const common = require('./utils/common')
const constant = require('./utils/constant')
const healthCheckApi = require('./routers/index')
const requestLogService = require('./services/request-log-service')
const moment = require('moment')
const fileUpload = require('express-fileupload')

require('dotenv').config({ path: `./.env.${process.env.NODE_ENV}` })
const Pool = require('pg').Pool

async function loadConfig() {
  const poolWrite = new Pool({
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    host: process.env.DB_HOST_WRITE
  })
  const poolRead = new Pool({
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    host: process.env.DB_HOST_READ
  })
  global.poolWrite = poolWrite
  global.poolRead = poolRead

  common.log('Service phuc vu o port:' + process.env.PORT)
  httpServer.listen(process.env.PORT)
}

loadConfig()

app.use(
  bodyParser.urlencoded({
    extended: true
  })
)
app.use(bodyParser.json())
app.use(function (req, res, next) {
  req.requestTime = moment().format(constant.DATE_FORMAT.YYYYMMDD_HHmmssSSS)
  next()
  res.on('finish', () => {
    requestLogService.saveRequestLog(req, res)
  })
})
app.use(
  fileUpload({
    limits: { fileSize: 50 * 1024 * 1024 }
  })
)
const BASE_PATH = '/service-name'

app.use(`${BASE_PATH}/v1`, healthCheckApi)
