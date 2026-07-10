/**
 * Currency Formatting Utilities
 * Formats numbers as Indonesian Rupiah
 */

/**
 * Format a number as IDR currency
 * @param {number} amount - Amount to format
 * @param {boolean} showSymbol - Whether to show 'Rp' symbol
 */
export const formatCurrency = (amount, showSymbol = true) => {
  const num = parseFloat(amount) || 0;
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
  
  if (!showSymbol) {
    return formatted.replace('Rp', '').trim();
  }
  
  return formatted;
};

/**
 * Format a number with thousand separators (no currency symbol)
 * @param {number} amount
 */
export const formatNumber = (amount) => {
  const num = parseFloat(amount) || 0;
  return new Intl.NumberFormat('id-ID').format(num);
};

/**
 * Parse a formatted currency string back to number
 * @param {string} str - Formatted currency string
 */
export const parseCurrency = (str) => {
  if (!str) return 0;
  return parseFloat(str.toString().replace(/[^0-9,-]/g, '').replace(',', '.')) || 0;
};

/**
 * Format currency compactly (e.g., 1.5 Jt, 2 Rb)
 * @param {number} amount
 */
export const formatCompact = (amount) => {
  const num = parseFloat(amount) || 0;
  if (num >= 1_000_000_000) return `Rp ${(num / 1_000_000_000).toFixed(1)} M`;
  if (num >= 1_000_000) return `Rp ${(num / 1_000_000).toFixed(1)} Jt`;
  if (num >= 1_000) return `Rp ${(num / 1_000).toFixed(0)} Rb`;
  return formatCurrency(num);
};
