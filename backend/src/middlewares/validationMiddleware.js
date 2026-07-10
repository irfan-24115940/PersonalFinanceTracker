/**
 * Validation Middleware
 * Handles express-validator validation results
 */

const { validationResult } = require('express-validator');
const { sendBadRequest } = require('../utils/response');

/**
 * Middleware to check validation results from express-validator
 * Should be used AFTER validation chain
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      field: err.path || err.param,
      message: err.msg,
    }));
    
    return sendBadRequest(res, 'Validasi gagal. Periksa kembali data yang Anda masukkan.', formattedErrors);
  }
  
  next();
};

module.exports = { validate };
