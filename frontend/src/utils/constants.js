/**
 * App-wide Constants
 */

export const TRANSACTION_TYPES = [
  { value: 'Pengeluaran', label: 'Pengeluaran', color: '#ef4444' },
  { value: 'Pemasukan', label: 'Pemasukan', color: '#10b981' },
];

export const TRANSACTION_STATUS = [
  { value: 'Lunas', label: 'Lunas' },
  { value: 'Pending', label: 'Pending' },
];

export const DEBT_TYPES = [
  { value: 'Hutang', label: 'Hutang' },
  { value: 'Piutang', label: 'Piutang' },
];

export const DEBT_STATUS = [
  { value: 'Aktif', label: 'Aktif' },
  { value: 'Lunas', label: 'Lunas' },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Terbaru' },
  { value: 'oldest', label: 'Terlama' },
  { value: 'nominal_desc', label: 'Nominal Terbesar' },
  { value: 'nominal_asc', label: 'Nominal Terkecil' },
];

export const DEFAULT_CATEGORY_ICONS = [
  'FaUtensils', 'FaCoffee', 'FaShoppingBag', 'FaCar', 'FaWifi',
  'FaBolt', 'FaTint', 'FaMoneyBillWave', 'FaGift', 'FaChartLine',
  'FaHeartbeat', 'FaBook', 'FaGamepad', 'FaEllipsisH', 'FaHome',
  'FaPhone', 'FaPlane', 'FaFilm', 'FaMusic', 'FaTools',
];

export const CHART_COLORS = [
  '#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6',
  '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316',
];

export const INCOME_COLOR = '#10b981';
export const EXPENSE_COLOR = '#ef4444';
export const BUDGET_WARNING_THRESHOLD = 0.8; // 80%
export const BUDGET_CRITICAL_THRESHOLD = 1.0; // 100%
