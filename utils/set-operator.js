const { AddOperatorStrategy, SubtractOperatorStrategy } = require('./sql-operator-generate')

function Add(value) {
  return new AddOperatorStrategy(value)
}
function Subtract(value) {
  return new SubtractOperatorStrategy(value)
}

module.exports = {
  Add,
  Subtract
}
