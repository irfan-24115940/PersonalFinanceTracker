/**
 * Date Helper Utilities
 */

/**
 * Get current date in ISO format (YYYY-MM-DD)
 */
const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Get current timestamp
 */
const getCurrentTimestamp = () => {
  return new Date().toISOString();
};

/**
 * Format date to DD/MM/YYYY
 */
const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

/**
 * Get first and last day of a month
 * @param {number} month - Month (1-12)
 * @param {number} year - Year (YYYY)
 */
const getMonthRange = (month, year) => {
  const firstDay = new Date(year, month - 1, 1).toISOString().split('T')[0];
  const lastDay = new Date(year, month, 0).toISOString().split('T')[0];
  return { firstDay, lastDay };
};

/**
 * Get current month and year
 */
const getCurrentMonthYear = () => {
  const now = new Date();
  return {
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  };
};

/**
 * Check if a date is past due
 * @param {string} dateString - Date string to check
 */
const isPastDue = (dateString) => {
  if (!dateString) return false;
  const dueDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return dueDate < today;
};

/**
 * Get days until due date
 * @param {string} dateString - Due date string
 */
const getDaysUntilDue = (dateString) => {
  if (!dateString) return null;
  const dueDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffTime = dueDate - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

module.exports = {
  getCurrentDate,
  getCurrentTimestamp,
  formatDate,
  getMonthRange,
  getCurrentMonthYear,
  isPastDue,
  getDaysUntilDue,
};
