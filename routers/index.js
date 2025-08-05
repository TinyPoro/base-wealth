const express = require('express')
const router = express.Router()
router.get('/healthcheck', function (request, response) {
  console.log('Check server info')
  response.json((response.body = { message: 'Wealth service is alive' }))
})

module.exports = router
