/**
 * Application Constants
 */

const TRANSACTION_TYPES = {
  INCOME: 'Pemasukan',
  EXPENSE: 'Pengeluaran',
};

const TRANSACTION_STATUS = {
  PAID: 'Lunas',
  PENDING: 'Pending',
};

const DEBT_TYPES = {
  DEBT: 'Hutang',
  RECEIVABLE: 'Piutang',
};

const DEBT_STATUS = {
  ACTIVE: 'Aktif',
  PAID: 'Lunas',
};

const SAVINGS_STATUS = {
  ACTIVE: 'Aktif',
  ACHIEVED: 'Tercapai',
};

const DEFAULT_CATEGORIES = [
  { nama: 'Makanan', icon: 'FaUtensils', color: '#FF6B6B' },
  { nama: 'Minuman', icon: 'FaCoffee', color: '#4ECDC4' },
  { nama: 'Belanja', icon: 'FaShoppingBag', color: '#45B7D1' },
  { nama: 'Transport', icon: 'FaCar', color: '#96CEB4' },
  { nama: 'Internet', icon: 'FaWifi', color: '#FFEAA7' },
  { nama: 'Listrik', icon: 'FaBolt', color: '#DFE6E9' },
  { nama: 'Air', icon: 'FaTint', color: '#74B9FF' },
  { nama: 'Gaji', icon: 'FaMoneyBillWave', color: '#00B894' },
  { nama: 'Bonus', icon: 'FaGift', color: '#FDCB6E' },
  { nama: 'Investasi', icon: 'FaChartLine', color: '#6C5CE7' },
  { nama: 'Kesehatan', icon: 'FaHeartbeat', color: '#E17055' },
  { nama: 'Pendidikan', icon: 'FaBook', color: '#0984E3' },
  { nama: 'Hiburan', icon: 'FaGamepad', color: '#A29BFE' },
  { nama: 'Lainnya', icon: 'FaEllipsisH', color: '#B2BEC3' },
];

const SHEETS = {
  TRANSACTIONS: 'Transactions',
  CATEGORIES: 'Categories',
  BUDGETS: 'Budgets',
  SAVINGS: 'SavingsGoals',
  DEBTS: 'Debts',
  SETTINGS: 'Settings',
};

module.exports = {
  TRANSACTION_TYPES,
  TRANSACTION_STATUS,
  DEBT_TYPES,
  DEBT_STATUS,
  SAVINGS_STATUS,
  DEFAULT_CATEGORIES,
  SHEETS,
};
