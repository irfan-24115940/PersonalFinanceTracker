/**
 * Simple Logger Utility
 */

const config = require('../config/env');

const logger = {
  /**
   * Log informational message
   */
  info: (message, data = null) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [INFO] ${message}`, data ? JSON.stringify(data) : '');
  },

  /**
   * Log error message
   */
  error: (message, error = null) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] [ERROR] ${message}`, error ? error.message || error : '');
  },

  /**
   * Log warning message
   */
  warn: (message, data = null) => {
    const timestamp = new Date().toISOString();
    console.warn(`[${timestamp}] [WARN] ${message}`, data ? JSON.stringify(data) : '');
  },

  /**
   * Log debug message (only in development)
   */
  debug: (message, data = null) => {
    if (config.nodeEnv === 'development') {
      const timestamp = new Date().toISOString();
      console.log(`[${timestamp}] [DEBUG] ${message}`, data ? JSON.stringify(data) : '');
    }
  },
};

module.exports = logger;
