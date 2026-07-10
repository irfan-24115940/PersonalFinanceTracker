/**
 * ID Generator Helper
 * Generates unique IDs for records
 */

/**
 * Generate a unique ID with prefix
 * @param {string} prefix - Prefix for the ID (e.g., 'TRX', 'CAT', 'BDG')
 */
const generateId = (prefix = 'ID') => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

/**
 * Generate transaction ID
 */
const generateTransactionId = () => generateId('TRX');

/**
 * Generate category ID
 */
const generateCategoryId = () => generateId('CAT');

/**
 * Generate budget ID
 */
const generateBudgetId = () => generateId('BDG');

/**
 * Generate savings goal ID
 */
const generateSavingsId = () => generateId('SAV');

/**
 * Generate debt ID
 */
const generateDebtId = () => generateId('DBT');

module.exports = {
  generateId,
  generateTransactionId,
  generateCategoryId,
  generateBudgetId,
  generateSavingsId,
  generateDebtId,
};
