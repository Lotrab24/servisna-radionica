export class ApiError extends Error {
  constructor(message, status, fields = null) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.fields = fields
  }
}