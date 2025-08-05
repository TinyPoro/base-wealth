const axios = require('axios')
const moment = require('moment')
const constant = require('../utils/constant')
const pino = require('pino')

const logger = pino({
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true
    }
  }
})

let moduleName
/**
 * Ham set ten service cho common.
 * @param {*} name
 */
const setServiceName = function (name) {
  moduleName = name
}
/**
 * Ham ghi log
 * @param {*} event
 * @param {*} l
 */
const log = function (event) {
  const day = formatDate({ format: constant.DATE_FORMAT.YYYYMMDD_HHmmss })
  const str = day + '|' + moduleName + '|' + event
  logger.info(str)
}

const logError = function (event) {
  const day = formatDate({ format: constant.DATE_FORMAT.YYYYMMDD_HHmmss })
  const str = day + '|' + moduleName + '|' + event
  logger.error(str)
}

const formatDate = ({ date, format = constant.DATE_FORMAT.YYYYMMDD2 }) => {
  if (!date) {
    return moment().format(format)
  }
  return moment(date).format(format)
}

const getAPI = function (link, header) {
  return new Promise(function (resolve, reject) {
    try {
      const config = {
        method: 'get',
        url: link,
        headers: header
      }
      axios(config)
        .then(function (response) {
          resolve(response.data)
        })
        .catch((error) => {
          if (error.response) {
            resolve(error.response.data)
          } else {
            reject(error)
          }
        })
    } catch (e) {
      reject(e)
    }
  })
}

const postAPI = function (
  link,
  json,
  form,
  header = { 'Content-type': 'application/json' },
) {
  return new Promise(function (resolve, reject) {
    try {
      const qs = require('qs')
      const dataForm = qs.stringify(form)
      const dataJson = JSON.stringify(json)
      const config = {
        method: 'post',
        url: link,
        headers: header,
        data: json !== undefined ? dataJson : dataForm
      }
      axios(config)
        .then(function (response) {
          resolve(response.data)
        })
        .catch((error) => {
          reject(error.message)
        })
    } catch (e) {
      reject(e)
    }
  })
}

module.exports = {
  setServiceName,
  log,
  logError,
  postAPI,
  getAPI,
  formatDate
}
