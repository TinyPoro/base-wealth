const _ = require('lodash')
const { SQLOperatorGenerator } = require('../utils/sql-operator-generate')
class BaseRepository {
  static metadata
  static EntityClass

  static create(data) {
    return new this.EntityClass(_.omit(data, [this.metadata.primaryKey]))
  }

  static async save(data) {
    if (Array.isArray(data) && data.length) {
      return this.saveMany({
        entities: data,
        metadata: this.metadata
      })
    }
    return this.saveOne({
      entity: data,
      metadata: this.metadata
    })
  }

  static async baseSelectV2({
    tableName = 'tableName',
    selectQuery = '*',
    queryWhereObj = {},
    queryOrderObj = {},
    offset = null,
    limit = null,
    rawResponse = false,
    poolConnect = global.poolRead
  }) {
    const keyValueArray = Object.entries(queryWhereObj)

    const condition = {
      parameters: [],
      index: 0,
      listQueryWhere: []
    }
    const sqlGenerator = new SQLOperatorGenerator(condition)
    for (const [key, value] of keyValueArray) {
      sqlGenerator.setStrategy(value)
      sqlGenerator.generateQueryWhere(key)
    }
    const queryWhere = sqlGenerator.genAllQueryWhere()
    const queryOrder = sqlGenerator.genAllQueryOrder(queryOrderObj)
    const queryOffset = sqlGenerator.genQueryOffset(offset)
    const queryLimit = sqlGenerator.genQueryLimit(limit)

    const sqlQuery = `select ${selectQuery} from ${tableName} ${queryWhere} ${queryOrder} ${queryOffset} ${queryLimit}`
    const result = await poolConnect.query(sqlQuery, condition.parameters)

    if (rawResponse) {
      return result
    }
    return result.rows
  }

  static async baseUpdateV2({ tableName = 'tableName', fieldsValueObj = {}, queryWhereObj = {}, isReturn = false }) {
    const keyValueArrayWhere = Object.entries(queryWhereObj)
    const keyValueArraySet = Object.entries(fieldsValueObj)

    const condition = {
      parameters: [],
      index: 0,
      listQueryWhere: [],
      listQuerySet: []
    }
    const sqlGenerator = new SQLOperatorGenerator(condition)

    for (const [key, value] of keyValueArraySet) {
      sqlGenerator.setStrategy(value)
      sqlGenerator.generateQuerySet(key)
    }

    for (const [key, value] of keyValueArrayWhere) {
      sqlGenerator.setStrategy(value)
      sqlGenerator.generateQueryWhere(key)
    }

    const querySet = sqlGenerator.genAllQuerySet()
    const queryWhere = sqlGenerator.genAllQueryWhere()

    const returnQuery = isReturn ? 'returning *' : ''

    const sqlQuery = `UPDATE ${tableName} ${querySet} ${queryWhere} ${returnQuery}`
    console.log(
      `UPDATE Table: ${tableName} - Where: ${JSON.stringify(queryWhereObj)} - Data: ${JSON.stringify(fieldsValueObj)}`
    )

    const result = await global.poolWrite.query(sqlQuery, condition.parameters)
    if (isReturn) {
      return result.rows
    }
    return result
  }

  static async baseInsertV2({ tableName = 'tableName', fieldsValueObj = {}, isReturn = false }) {
    const fields = Object.keys(fieldsValueObj).join(',')
    const valuesArray = Object.values(fieldsValueObj)
    const queryValues = valuesArray.map((item, index) => `$${index + 1}`).join(',')
    const returnQuery = isReturn ? 'returning *' : ''
    const sqlQuery = `insert into ${tableName} (${fields}) values (${queryValues}) ${returnQuery}`

    const result = await global.poolWrite.query(sqlQuery, valuesArray)
    if (isReturn) {
      return result.rows
    }
    return result
  }

  static async saveOne({ entity = {}, metadata = {} }) {
    if (_.isEmpty(entity)) {
      throw new Error('Entity is empty')
    }
    const { tableName, primaryKey, createdDateColumn, updatedDateColumn } = metadata
    let result
    const fieldsValueObj = _.omit(entity, [primaryKey])
    console.log(`SAVE Table: ${tableName} - Entity: ${JSON.stringify(fieldsValueObj)}`)
    if (primaryKey && entity[primaryKey] != null) {
      updatedDateColumn && (fieldsValueObj[updatedDateColumn] = new Date())
      result = await this.baseUpdateV2({
        tableName,
        fieldsValueObj,
        queryWhereObj: {
          [primaryKey]: entity[primaryKey]
        },
        isReturn: true
      })
    } else {
      createdDateColumn && (fieldsValueObj[createdDateColumn] = new Date())
      updatedDateColumn && (fieldsValueObj[updatedDateColumn] = new Date())
      result = await this.baseInsertV2({
        tableName,
        fieldsValueObj,
        isReturn: true
      })
    }
    return result?.[0] || undefined
  }

  static async saveMany({ entities = [], metadata = {} }) {
    const result = await Promise.all(
      entities.map((entity) => {
        return this.saveOne({
          entity,
          metadata
        })
      })
    )
    return result
  }

  static castArrayToEntities(arrayOfData = []) {
    return arrayOfData.map((data) => new this.EntityClass(data))
  }

  static async findAll({ where, limit, offset, order }) {
    const listResult = await this.baseSelectV2({
      tableName: this.metadata.tableName,
      limit,
      offset,
      queryWhereObj: where,
      queryOrderObj: order
    })
    return this.castArrayToEntities(listResult)
  }

  static async findAllBy(where) {
    const listResult = await this.baseSelectV2({
      tableName: this.metadata.tableName,
      queryWhereObj: where
    })
    return this.castArrayToEntities(listResult)
  }

  static async findOne({ where, order }) {
    const result = await this.baseSelectV2({
      tableName: this.metadata.tableName,
      limit: 1,
      queryWhereObj: where,
      queryOrderObj: order
    })
    if (result.length) {
      return new this.EntityClass(result?.[0])
    }
    return undefined
  }

  static async findOneBy(where) {
    const result = await this.baseSelectV2({
      tableName: this.metadata.tableName,
      limit: 1,
      queryWhereObj: where
    })
    if (result.length) {
      return new this.EntityClass(result?.[0])
    }
    return undefined
  }

  static async update({ where, data }) {
    this.metadata.updatedDateColumn && (data[this.metadata.updatedDateColumn] = new Date())
    const listResult = await this.baseUpdateV2({
      tableName: this.metadata.tableName,
      queryWhereObj: where,
      fieldsValueObj: data,
      isReturn: true
    })
    return this.castArrayToEntities(listResult)
  }
}

module.exports = BaseRepository
