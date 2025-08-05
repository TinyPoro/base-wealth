const { saveOne } = require('../repositories/base.repository')

class BaseEntity {
  async save(metadata) {
    await saveOne({ entity: this, metadata })
    return this
  }
}

module.exports = BaseEntity
