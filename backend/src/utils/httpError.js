// Gabim me status HTTP — service-et e hedhin, errorHandler e kthen si JSON
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = HttpError;
