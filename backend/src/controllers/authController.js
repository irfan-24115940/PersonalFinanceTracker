/**
 * Auth Controller
 * Handles PIN-based login and JWT generation
 */

const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { sendSuccess, sendUnauthorized, sendBadRequest } = require('../utils/response');
const logger = require('../utils/logger');

/**
 * POST /api/auth/login
 * Login with PIN, returns JWT token
 */
const login = async (req, res) => {
  try {
    const { pin } = req.body;
    
    if (!pin) {
      return sendBadRequest(res, 'PIN wajib diisi');
    }
    
    // Verify PIN
    if (pin !== config.app.pin) {
      logger.warn('Failed login attempt');
      return sendUnauthorized(res, 'PIN salah. Silakan coba lagi.');
    }
    
    // Generate JWT
    const token = jwt.sign(
      { authenticated: true, loginAt: new Date().toISOString() },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );
    
    logger.info('User logged in successfully');
    
    return sendSuccess(res, { token, expiresIn: config.jwt.expiresIn }, 'Login berhasil');
  } catch (error) {
    logger.error('Login error:', error);
    return sendBadRequest(res, 'Terjadi kesalahan saat login');
  }
};

/**
 * POST /api/auth/verify
 * Verify if the current JWT token is still valid
 */
const verifyToken = async (req, res) => {
  // If this route is reached, authMiddleware already validated the token
  return sendSuccess(res, { authenticated: true }, 'Token valid');
};

/**
 * POST /api/auth/change-pin
 * Change the app PIN (updates .env in-memory only, requires restart for permanent change)
 */
const changePin = async (req, res) => {
  try {
    const { currentPin, newPin } = req.body;
    
    if (!currentPin || !newPin) {
      return sendBadRequest(res, 'PIN lama dan PIN baru wajib diisi');
    }
    
    if (currentPin !== config.app.pin) {
      return sendUnauthorized(res, 'PIN lama salah');
    }
    
    if (newPin.length < 4 || newPin.length > 8) {
      return sendBadRequest(res, 'PIN baru harus 4-8 digit');
    }
    
    // Update in memory (requires .env update for persistence)
    config.app.pin = newPin;
    
    return sendSuccess(res, null, 'PIN berhasil diubah. Perbarui file .env untuk menyimpan secara permanen.');
  } catch (error) {
    logger.error('Change PIN error:', error);
    return sendBadRequest(res, 'Terjadi kesalahan saat mengubah PIN');
  }
};

module.exports = { login, verifyToken, changePin };
