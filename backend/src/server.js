/**
 * Server Entry Point
 * Starts the Express server
 */

require('dotenv').config();
const app = require('./app');
const config = require('./config/env');
const logger = require('./utils/logger');

const PORT = config.port;

const server = app.listen(PORT, () => {
  logger.info(`🚀 Personal Finance Tracker API running on port ${PORT}`);
  logger.info(`📊 Environment: ${config.nodeEnv}`);
  logger.info(`🔗 Health check: http://localhost:${PORT}/health`);
  
  if (!config.gas.url) {
    logger.warn('⚠️  GAS_URL not set in .env! Data will not sync to Google Sheets.');
    logger.warn('   Set GAS_URL after deploying your Google Apps Script.');
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    logger.info('Server closed.');
    process.exit(0);
  });
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

module.exports = server;
