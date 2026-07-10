/**
 * Date Formatting Utilities
 */

import { format, parseISO, isValid, formatDistanceToNow, isBefore, startOfDay } from 'date-fns';
import { id } from 'date-fns/locale';

/**
 * Format a date string to Indonesian format (e.g., 11 Juli 2024)
 * @param {string|Date} date
 */
export const formatDateLong = (date) => {
  if (!date) return '-';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return format(d, 'd MMMM yyyy', { locale: id });
  } catch {
    return '-';
  }
};

/**
 * Format date to short form (e.g., 11 Jul 2024)
 */
export const formatDateShort = (date) => {
  if (!date) return '-';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return format(d, 'd MMM yyyy', { locale: id });
  } catch {
    return '-';
  }
};

/**
 * Format date to YYYY-MM-DD (for input[type=date])
 */
export const formatDateInput = (date) => {
  if (!date) return '';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return format(d, 'yyyy-MM-dd');
  } catch {
    return '';
  }
};

/**
 * Get relative time (e.g., "2 hari yang lalu")
 */
export const timeAgo = (date) => {
  if (!date) return '-';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return formatDistanceToNow(d, { addSuffix: true, locale: id });
  } catch {
    return '-';
  }
};

/**
 * Get month name in Indonesian
 */
export const getMonthName = (month, year) => {
  const date = new Date(year, month - 1, 1);
  return format(date, 'MMMM yyyy', { locale: id });
};

/**
 * Get list of months
 */
export const MONTHS = [
  { value: 1, label: 'Januari' },
  { value: 2, label: 'Februari' },
  { value: 3, label: 'Maret' },
  { value: 4, label: 'April' },
  { value: 5, label: 'Mei' },
  { value: 6, label: 'Juni' },
  { value: 7, label: 'Juli' },
  { value: 8, label: 'Agustus' },
  { value: 9, label: 'September' },
  { value: 10, label: 'Oktober' },
  { value: 11, label: 'November' },
  { value: 12, label: 'Desember' },
];

/**
 * Check if a date is past due
 */
export const isPastDue = (dateStr) => {
  if (!dateStr) return false;
  try {
    return isBefore(parseISO(dateStr), startOfDay(new Date()));
  } catch {
    return false;
  }
};

/**
 * Get current year and nearby years
 */
export const getYearOptions = () => {
  const current = new Date().getFullYear();
  return Array.from({ length: 5 }, (_, i) => current - 2 + i);
};

export const TODAY = format(new Date(), 'yyyy-MM-dd');
export const CURRENT_MONTH = new Date().getMonth() + 1;
export const CURRENT_YEAR = new Date().getFullYear();
