/**
 * Google Apps Script Service
 * All communication with Google Sheets goes through this service.
 * Frontend NEVER calls GAS directly — only this backend service does.
 */

const axios = require('axios');
const config = require('../config/env');
const logger = require('../utils/logger');

/**
 * Make a GET request to Google Apps Script
 * @param {string} action - The action parameter for GAS
 * @param {object} params - Additional query parameters
 */
const gasGet = async (action, params = {}) => {
  if (!config.gas.url) {
    logger.warn('GAS_URL not configured. Returning empty data.');
    return [];
  }

  try {
    const response = await axios.get(config.gas.url, {
      params: { action, ...params },
      timeout: 30000,
    });

    // Detect HTML response (Google Login redirect) — GAS access is set to 'Me only'
    const contentType = response.headers?.['content-type'] || '';
    if (contentType.includes('text/html') || (typeof response.data === 'string' && response.data.trim().startsWith('<'))) {
      logger.error(`GAS GET [${action}] returned HTML instead of JSON. Check GAS deployment access settings.`);
      throw new Error('GAS_AUTH_ERROR: Google Apps Script mengembalikan halaman login. Ubah akses deployment ke "Anyone".');
    }
    
    logger.debug(`GAS GET [${action}]`, { status: response.status });
    return response.data;
  } catch (error) {
    logger.error(`GAS GET [${action}] failed:`, error.message);
    throw error;
  }
};

/**
 * Make a POST request to Google Apps Script
 * @param {string} action - The action parameter for GAS
 * @param {object} data - Request body data
 */
const gasPost = async (action, data = {}) => {
  if (!config.gas.url) {
    logger.warn('GAS_URL not configured. Simulating success response.');
    return { success: true, id: `MOCK-${Date.now()}`, ...data };
  }

  try {
    const response = await axios.post(config.gas.url, data, {
      params: { action },
      headers: { 'Content-Type': 'application/json' },
      timeout: 30000,
    });

    // Detect HTML response (Google Login redirect) — GAS access is set to 'Me only'
    const contentType = response.headers?.['content-type'] || '';
    if (contentType.includes('text/html') || (typeof response.data === 'string' && response.data.trim().startsWith('<'))) {
      logger.error(`GAS POST [${action}] returned HTML instead of JSON. Check GAS deployment access settings.`);
      throw new Error('GAS_AUTH_ERROR: Google Apps Script mengembalikan halaman login. Ubah akses deployment ke "Anyone".');
    }
    
    logger.debug(`GAS POST [${action}]`, { status: response.status });
    return response.data;
  } catch (error) {
    logger.error(`GAS POST [${action}] failed:`, error.message);
    throw error;
  }
};

// ============================================================
// TRANSACTIONS
// ============================================================

const getTransactions = async (params = {}) => {
  return await gasGet('getTransactions', params);
};

const addTransaction = async (data) => {
  return await gasPost('addTransaction', data);
};

const updateTransaction = async (data) => {
  return await gasPost('updateTransaction', data);
};

const deleteTransaction = async (id) => {
  return await gasPost('deleteTransaction', { id });
};

// ============================================================
// CATEGORIES
// ============================================================

const getCategories = async () => {
  return await gasGet('getCategories');
};

const addCategory = async (data) => {
  return await gasPost('addCategory', data);
};

const updateCategory = async (data) => {
  return await gasPost('updateCategory', data);
};

const deleteCategory = async (id) => {
  return await gasPost('deleteCategory', { id });
};

// ============================================================
// BUDGETS
// ============================================================

const getBudgets = async (params = {}) => {
  return await gasGet('getBudgets', params);
};

const addBudget = async (data) => {
  return await gasPost('addBudget', data);
};

const updateBudget = async (data) => {
  return await gasPost('updateBudget', data);
};

const deleteBudget = async (id) => {
  return await gasPost('deleteBudget', { id });
};

// ============================================================
// SAVINGS GOALS
// ============================================================

const getSavings = async () => {
  return await gasGet('getSavings');
};

const addSavings = async (data) => {
  return await gasPost('addSavings', data);
};

const updateSavings = async (data) => {
  return await gasPost('updateSavings', data);
};

const deleteSavings = async (id) => {
  return await gasPost('deleteSavings', { id });
};

// ============================================================
// DEBTS
// ============================================================

const getDebts = async () => {
  return await gasGet('getDebts');
};

const addDebt = async (data) => {
  return await gasPost('addDebt', data);
};

const updateDebt = async (data) => {
  return await gasPost('updateDebt', data);
};

const deleteDebt = async (id) => {
  return await gasPost('deleteDebt', { id });
};

// ============================================================
// SETTINGS
// ============================================================

const getSettings = async () => {
  return await gasGet('getSettings');
};

const updateSettings = async (data) => {
  return await gasPost('updateSettings', data);
};

module.exports = {
  gasGet,
  gasPost,
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  getBudgets,
  addBudget,
  updateBudget,
  deleteBudget,
  getSavings,
  addSavings,
  updateSavings,
  deleteSavings,
  getDebts,
  addDebt,
  updateDebt,
  deleteDebt,
  getSettings,
  updateSettings,
};
