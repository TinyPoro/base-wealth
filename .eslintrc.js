module.exports = {
  env: {
    es2021: true,
    node: true
  },
  extends: ['standard'],
  parserOptions: {
    ecmaVersion: 'latest'
  },
  rules: {
    eqeqeq: 'off',
    camelcase: 'off',
    'no-unmodified-loop-condition': 'off',
    'space-before-function-paren': 'off'
  }
}
