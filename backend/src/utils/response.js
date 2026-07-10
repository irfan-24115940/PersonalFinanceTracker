/**
 * Standard API Response Utilities
 * Provides consistent JSON response format across all controllers
 */

/**
 * Send a success response
 * @param {object} res - Express response object
 * @param {*} data - Response data
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code
 */
const sendSuccess = (res, data = null, message = 'Berhasil', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Send an error response
 * @param {object} res - Express response object
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @param {*} errors - Validation errors or additional error info
 */
const sendError = (res, message = 'Terjadi kesalahan', statusCode = 500, errors = null) => {
  const response = {
    success: false,
    message,
    timestamp: new Date().toISOString(),
  };
  
  if (errors) {
    response.errors = errors;
  }
  
  return res.status(statusCode).json(response);
};

/**
 * Send a created response (201)
 */
const sendCreated = (res, data = null, message = 'Data berhasil dibuat') => {
  return sendSuccess(res, data, message, 201);
};

/**
 * Send a not found response (404)
 */
const sendNotFound = (res, message = 'Data tidak ditemukan') => {
  return sendError(res, message, 404);
};

/**
 * Send an unauthorized response (401)
 */
const sendUnauthorized = (res, message = 'Tidak diizinkan') => {
  return sendError(res, message, 401);
};

/**
 * Send a bad request response (400)
 */
const sendBadRequest = (res, message = 'Permintaan tidak valid', errors = null) => {
  return sendError(res, message, 400, errors);
};

module.exports = {
  sendSuccess,
  sendError,
  sendCreated,
  sendNotFound,
  sendUnauthorized,
  sendBadRequest,
};
