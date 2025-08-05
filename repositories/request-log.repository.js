const BaseRepository = require('./base.repository')
const { RequestLogEntity, metadata } = require('../entities/request-log.entity')

class RequestLogRepository extends BaseRepository {
  static metadata = metadata
  static EntityClass = RequestLogEntity

  /**
   * Create new RequestLogEntity based on the provided parameters.
   * @param {RequestLogEntity} data - Data of entity
   * @returns {RequestLogEntity} -  RequestLogEntitíe.
   */
  static create(data) {
    return super.create(data)
  }

  /**
   * Save Entity based on the provided parameters.
   * @param {RequestLogEntity & RequestLogEntity[]} data - Data of entity
   * @returns {Promise<RequestLogEntity & RequestLogEntity[]>} -  RequestLogEntitíe.
   */
  static async save(data) {
    return super.save(data)
  }

  /**
   *  Find One entity
   * @param {Object} options - Options for querying entities.
   * @param {RequestLogEntity} options.where - Where conditions.
   * @param {RequestLogEntity} options.order - Order condition.
   * @returns {Promise<RequestLogEntity>} - A promise that resolves to an array of RequestLogEntitíe.
   */
  static async findOne({ where, order }) {
    return super.findOne({ where, order })
  }

  /**
   * Find all RequestLogEntitíe based on the provided parameters.
   * @param {Object} options - Options for querying entities.
   * @param {RequestLogEntity} options.where - Where conditions.
   * @param {number} options.limit - Limit the number of results.
   * @param {number} options.offset - Offset for paginated results.
   * @param {RequestLogEntity} options.order - Order conditions.
   * @returns {Promise<RequestLogEntity[]>} - A promise that resolves to an array of RequestLogEntitíe.
   */
  static async findAll({ where, limit, offset, order }) {
    return super.findAll({ where, limit, offset, order })
  }

  /**
   * Find all by RequestLogEntitíe based on the provided parameters.
   * @param {RequestLogEntity} where - Where conditions for querying entities.
   * @returns {Promise<RequestLogEntity[]>} - A promise that resolves to an array of RequestLogEntitíe.
   */
  static async findAllBy(where) {
    return super.findAllBy(where)
  }

  /**
   * Update RequestLogEntitíe based on the provided parameters.
   * @param {Object} options - Options for querying entities.
   * @param {RequestLogEntity} options.where - Where conditions.
   * @param {RequestLogEntity} options.data - Order conditions.
   * @returns {Promise<RequestLogEntity[]>} -  RequestLogEntitíe.
   */
  static async update({ where, data }) {
    return super.update({ where, data })
  }
}

module.exports = RequestLogRepository
