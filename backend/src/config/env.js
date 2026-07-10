/**
 * Environment Configuration
 * Loads and validates all environment variables
 */
require('dotenv').config();

const config = {
  port: parseInt(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_secret_change_this',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  
  app: {
    pin: process.env.APP_PIN || '123456',
  },
  
  gas: {
    url: process.env.GAS_URL || '',
  },
  
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  },
};

module.exports = config;
