const BaseEntity = require('./base.entity')

const metadata = {
  tableName: 'request_logs',
  primaryKey: 'id',
  createdDateColumn: 'created_date',
  updatedDateColumn: 'updated_date'
}

class RequestLogEntity extends BaseEntity {
  constructor({
    id,
    api,
    event_type,
    contract_number,
    cust_id,
    tran_time,
    method,
    request_body,
    request_time,
    created_user,
    response,
    response_code,
    status_code,
    created_date,
    updated_date,
    response_time,
    request_params,
    request_query,
    request_headers,
  }) {
    super()
    this.id = id
    this.api = api
    this.event_type = event_type
    this.contract_number = contract_number
    this.cust_id = cust_id
    this.tran_time = tran_time
    this.method = method
    this.request_body = request_body
    this.request_time = request_time
    this.created_date = created_date
    this.updated_date = updated_date
    this.created_user = created_user
    this.response = response
    this.response_code = response_code
    this.status_code = status_code
    this.response_time = response_time
    this.request_params = request_params
    this.request_query = request_query
    this.request_headers = request_headers
  }

  async save() {
    return super.save(metadata)
  }
}

module.exports = {
  RequestLogEntity,
  metadata
}
