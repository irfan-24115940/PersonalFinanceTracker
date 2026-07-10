/**
 * Global Error Handler Middleware
 */

const logger = require('../utils/logger');
const { sendError } = require('../utils/response');

/**
 * Global error handling middleware
 * Must be registered LAST in express middleware chain
 */
const errorMiddleware = (err, req, res, next) => {
  logger.error(`Unhandled error on ${req.method} ${req.path}:`, err);
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    return sendError(res, 'Validasi gagal', 400, err.errors);
  }
  
  if (err.name === 'CastError') {
    return sendError(res, 'Format data tidak valid', 400);
  }
  
  // Default server error
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Terjadi kesalahan pada server';
  
  return sendError(res, message, statusCode);
};

/**
 * 404 Not Found handler
 * Must be registered BEFORE the error middleware
 */
const notFoundMiddleware = (req, res, next) => {
  const error = new Error(`Route ${req.method} ${req.path} tidak ditemukan`);
  error.statusCode = 404;
  next(error);
};

module.exports = { errorMiddleware, notFoundMiddleware };
