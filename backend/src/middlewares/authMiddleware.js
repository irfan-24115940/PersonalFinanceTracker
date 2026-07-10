/**
 * JWT Authentication Middleware
 * Verifies JWT token on protected routes
 */

const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { sendUnauthorized } = require('../utils/response');
const logger = require('../utils/logger');

/**
 * Middleware to verify JWT token
 * Adds decoded user payload to req.user
 */
const authMiddleware = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendUnauthorized(res, 'Token tidak ditemukan. Silakan login terlebih dahulu.');
    }
    
    const token = authHeader.split(' ')[1];
    
    // Verify token
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded;
    
    next();
  } catch (error) {
    logger.error('Auth middleware error:', error);
    
    if (error.name === 'TokenExpiredError') {
      return sendUnauthorized(res, 'Sesi telah berakhir. Silakan login kembali.');
    }
    
    if (error.name === 'JsonWebTokenError') {
      return sendUnauthorized(res, 'Token tidak valid.');
    }
    
    return sendUnauthorized(res, 'Autentikasi gagal.');
  }
};

module.exports = authMiddleware;
