/**
 * ============================================================
 * Personal Finance Tracker - Google Apps Script
 * ============================================================
 * Deploy this as a Web App with:
 * - Execute as: Me
 * - Who has access: Anyone
 * 
 * This script acts as a REST API for Google Sheets.
 * All requests go through the Express backend — frontend never
 * calls this directly.
 * ============================================================
 */

// ============================================================
// SHEET NAMES
// ============================================================
const SHEETS = {
  TRANSACTIONS: 'Transactions',
  CATEGORIES: 'Categories',
  BUDGETS: 'Budgets',
  SAVINGS: 'SavingsGoals',
  DEBTS: 'Debts',
  SETTINGS: 'Settings',
};

// ============================================================
// ENTRY POINTS
// ============================================================

/**
 * Handle GET requests
 */
function doGet(e) {
  try {
    const action = e.parameter.action;
    const params = e.parameter;
    let result;

    switch (action) {
      case 'getTransactions':
        result = getTransactions(params);
        break;
      case 'getCategories':
        result = getCategories();
        break;
      case 'getBudgets':
        result = getBudgets(params);
        break;
      case 'getSavings':
        result = getSavings();
        break;
      case 'getDebts':
        result = getDebts();
        break;
      case 'getSettings':
        result = getSettings();
        break;
      default:
        result = { error: 'Action tidak dikenal: ' + action };
    }

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle POST requests
 */
function doPost(e) {
  try {
    const action = e.parameter.action;
    const data = JSON.parse(e.postData.contents);
    let result;

    switch (action) {
      // Transactions
      case 'addTransaction':
        result = addTransaction(data);
        break;
      case 'updateTransaction':
        result = updateTransaction(data);
        break;
      case 'deleteTransaction':
        result = deleteRecord(SHEETS.TRANSACTIONS, data.id);
        break;

      // Categories
      case 'addCategory':
        result = addCategory(data);
        break;
      case 'updateCategory':
        result = updateCategory(data);
        break;
      case 'deleteCategory':
        result = deleteRecord(SHEETS.CATEGORIES, data.id);
        break;

      // Budgets
      case 'addBudget':
        result = addBudget(data);
        break;
      case 'updateBudget':
        result = updateBudget(data);
        break;
      case 'deleteBudget':
        result = deleteRecord(SHEETS.BUDGETS, data.id);
        break;

      // Savings
      case 'addSavings':
        result = addSavings(data);
        break;
      case 'updateSavings':
        result = updateSavings(data);
        break;
      case 'deleteSavings':
        result = deleteRecord(SHEETS.SAVINGS, data.id);
        break;

      // Debts
      case 'addDebt':
        result = addDebt(data);
        break;
      case 'updateDebt':
        result = updateDebt(data);
        break;
      case 'deleteDebt':
        result = deleteRecord(SHEETS.DEBTS, data.id);
        break;

      // Settings
      case 'updateSettings':
        result = updateSettings(data);
        break;

      default:
        result = { error: 'Action tidak dikenal: ' + action };
    }

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ============================================================
// HELPER FUNCTIONS
// ============================================================

/**
 * Get spreadsheet by active file
 */
function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * Get or create a sheet by name
 */
function getSheet(sheetName) {
  const ss = getSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    initSheet(sheet, sheetName);
  }
  return sheet;
}

/**
 * Initialize sheet headers
 */
function initSheet(sheet, sheetName) {
  const headers = {
    [SHEETS.TRANSACTIONS]: ['id', 'tanggal', 'nama', 'kategori', 'jenis', 'nominal', 'status', 'catatan', 'createdAt', 'updatedAt'],
    [SHEETS.CATEGORIES]: ['id', 'nama', 'icon', 'color', 'createdAt'],
    [SHEETS.BUDGETS]: ['id', 'bulan', 'tahun', 'kategori', 'budget', 'createdAt', 'updatedAt'],
    [SHEETS.SAVINGS]: ['id', 'nama', 'target', 'terkumpul', 'deadline', 'status', 'catatan', 'createdAt', 'updatedAt'],
    [SHEETS.DEBTS]: ['id', 'nama', 'jenis', 'nominal', 'tanggal', 'jatuhTempo', 'status', 'catatan', 'createdAt', 'updatedAt'],
    [SHEETS.SETTINGS]: ['key', 'value'],
  };

  if (headers[sheetName]) {
    const numCols = headers[sheetName].length;
    const headerRange = sheet.getRange(1, 1, 1, numCols);
    
    // Set Values
    headerRange.setValues([headers[sheetName]]);
    
    // Formatting Headers
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#f3f4f6'); // Light gray background
    headerRange.setBorder(true, true, true, true, true, true);
    
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, numCols);
  }
}

/**
 * Convert sheet rows to array of objects using header row as keys
 */
function sheetToObjects(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  
  const headers = data[0];
  return data.slice(1).map(row => {
    const obj = {};
    headers.forEach((header, i) => {
      obj[header] = row[i];
    });
    return obj;
  }).filter(obj => obj.id); // Filter empty rows
}

/**
 * Get column index by header name
 */
function getColIndex(sheet, colName) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  return headers.indexOf(colName) + 1; // 1-indexed
}

/**
 * Find row by ID (returns 1-indexed row number, -1 if not found)
 */
function findRowById(sheet, id) {
  const idCol = getColIndex(sheet, 'id');
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;
  
  const ids = sheet.getRange(2, idCol, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (ids[i][0] === id) {
      return i + 2; // +2 because: 0-indexed + header row
    }
  }
  return -1;
}

/**
 * Delete a record by ID from any sheet
 */
function deleteRecord(sheetName, id) {
  const sheet = getSheet(sheetName);
  const rowIndex = findRowById(sheet, id);
  
  if (rowIndex === -1) {
    return { success: false, message: 'Data tidak ditemukan' };
  }
  
  sheet.deleteRow(rowIndex);
  return { success: true, message: 'Data berhasil dihapus' };
}

// ============================================================
// TRANSACTIONS
// ============================================================

function getTransactions(params) {
  const sheet = getSheet(SHEETS.TRANSACTIONS);
  let transactions = sheetToObjects(sheet);
  
  // Filter by month and year
  if (params.month && params.year) {
    const month = parseInt(params.month);
    const year = parseInt(params.year);
    transactions = transactions.filter(t => {
      const date = new Date(t.tanggal);
      return date.getMonth() + 1 === month && date.getFullYear() === year;
    });
  }
  
  return transactions;
}

function addTransaction(data) {
  const sheet = getSheet(SHEETS.TRANSACTIONS);
  const headers = ['id', 'tanggal', 'nama', 'kategori', 'jenis', 'nominal', 'status', 'catatan', 'createdAt', 'updatedAt'];
  
  const row = headers.map(h => data[h] || '');
  sheet.appendRow(row);
  
  return { success: true, id: data.id, message: 'Transaksi berhasil ditambahkan' };
}

function updateTransaction(data) {
  const sheet = getSheet(SHEETS.TRANSACTIONS);
  const rowIndex = findRowById(sheet, data.id);
  
  if (rowIndex === -1) return { success: false, message: 'Transaksi tidak ditemukan' };
  
  const headers = ['id', 'tanggal', 'nama', 'kategori', 'jenis', 'nominal', 'status', 'catatan', 'createdAt', 'updatedAt'];
  const row = headers.map(h => data[h] !== undefined ? data[h] : '');
  sheet.getRange(rowIndex, 1, 1, headers.length).setValues([row]);
  
  return { success: true, message: 'Transaksi berhasil diperbarui' };
}

// ============================================================
// CATEGORIES
// ============================================================

function getCategories() {
  const sheet = getSheet(SHEETS.CATEGORIES);
  return sheetToObjects(sheet);
}

function addCategory(data) {
  const sheet = getSheet(SHEETS.CATEGORIES);
  const headers = ['id', 'nama', 'icon', 'color', 'createdAt'];
  const row = headers.map(h => data[h] || '');
  sheet.appendRow(row);
  return { success: true, id: data.id };
}

function updateCategory(data) {
  const sheet = getSheet(SHEETS.CATEGORIES);
  const rowIndex = findRowById(sheet, data.id);
  if (rowIndex === -1) return { success: false, message: 'Kategori tidak ditemukan' };
  const headers = ['id', 'nama', 'icon', 'color', 'createdAt'];
  const row = headers.map(h => data[h] !== undefined ? data[h] : '');
  sheet.getRange(rowIndex, 1, 1, headers.length).setValues([row]);
  return { success: true };
}

// ============================================================
// BUDGETS
// ============================================================

function getBudgets(params) {
  const sheet = getSheet(SHEETS.BUDGETS);
  let budgets = sheetToObjects(sheet);
  
  if (params.month && params.year) {
    budgets = budgets.filter(b => 
      parseInt(b.bulan) === parseInt(params.month) && 
      parseInt(b.tahun) === parseInt(params.year)
    );
  }
  
  return budgets;
}

function addBudget(data) {
  const sheet = getSheet(SHEETS.BUDGETS);
  const headers = ['id', 'bulan', 'tahun', 'kategori', 'budget', 'createdAt', 'updatedAt'];
  const row = headers.map(h => data[h] || '');
  sheet.appendRow(row);
  return { success: true, id: data.id };
}

function updateBudget(data) {
  const sheet = getSheet(SHEETS.BUDGETS);
  const rowIndex = findRowById(sheet, data.id);
  if (rowIndex === -1) return { success: false };
  const headers = ['id', 'bulan', 'tahun', 'kategori', 'budget', 'createdAt', 'updatedAt'];
  const row = headers.map(h => data[h] !== undefined ? data[h] : '');
  sheet.getRange(rowIndex, 1, 1, headers.length).setValues([row]);
  return { success: true };
}

// ============================================================
// SAVINGS GOALS
// ============================================================

function getSavings() {
  const sheet = getSheet(SHEETS.SAVINGS);
  return sheetToObjects(sheet);
}

function addSavings(data) {
  const sheet = getSheet(SHEETS.SAVINGS);
  const headers = ['id', 'nama', 'target', 'terkumpul', 'deadline', 'status', 'catatan', 'createdAt', 'updatedAt'];
  const row = headers.map(h => data[h] || '');
  sheet.appendRow(row);
  return { success: true, id: data.id };
}

function updateSavings(data) {
  const sheet = getSheet(SHEETS.SAVINGS);
  const rowIndex = findRowById(sheet, data.id);
  if (rowIndex === -1) return { success: false };
  const headers = ['id', 'nama', 'target', 'terkumpul', 'deadline', 'status', 'catatan', 'createdAt', 'updatedAt'];
  const row = headers.map(h => data[h] !== undefined ? data[h] : '');
  sheet.getRange(rowIndex, 1, 1, headers.length).setValues([row]);
  return { success: true };
}

// ============================================================
// DEBTS
// ============================================================

function getDebts() {
  const sheet = getSheet(SHEETS.DEBTS);
  return sheetToObjects(sheet);
}

function addDebt(data) {
  const sheet = getSheet(SHEETS.DEBTS);
  const headers = ['id', 'nama', 'jenis', 'nominal', 'tanggal', 'jatuhTempo', 'status', 'catatan', 'createdAt', 'updatedAt'];
  const row = headers.map(h => data[h] || '');
  sheet.appendRow(row);
  return { success: true, id: data.id };
}

function updateDebt(data) {
  const sheet = getSheet(SHEETS.DEBTS);
  const rowIndex = findRowById(sheet, data.id);
  if (rowIndex === -1) return { success: false };
  const headers = ['id', 'nama', 'jenis', 'nominal', 'tanggal', 'jatuhTempo', 'status', 'catatan', 'createdAt', 'updatedAt'];
  const row = headers.map(h => data[h] !== undefined ? data[h] : '');
  sheet.getRange(rowIndex, 1, 1, headers.length).setValues([row]);
  return { success: true };
}

// ============================================================
// SETTINGS
// ============================================================

function getSettings() {
  const sheet = getSheet(SHEETS.SETTINGS);
  const data = sheetToObjects(sheet);
  const settings = {};
  data.forEach(row => {
    settings[row.key] = row.value;
  });
  return settings;
}

function updateSettings(data) {
  const sheet = getSheet(SHEETS.SETTINGS);
  Object.entries(data).forEach(([key, value]) => {
    const lastRow = sheet.getLastRow();
    let found = false;
    if (lastRow > 1) {
      const keys = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < keys.length; i++) {
        if (keys[i][0] === key) {
          sheet.getRange(i + 2, 2).setValue(value);
          found = true;
          break;
        }
      }
    }
    if (!found) {
      sheet.appendRow([key, value]);
    }
  });
  return { success: true };
}

// ============================================================
// SETUP FUNCTION - Run once to initialize all sheets
// ============================================================

/**
 * Run this function manually in the Apps Script editor to set up
 * all sheets with proper headers for the first time.
 */
function setupSpreadsheet() {
  Object.values(SHEETS).forEach(sheetName => {
    const sheet = getSheet(sheetName);
    initSheet(sheet, sheetName); // Force formatting for existing sheets
  });
  
  // Add default categories if empty
  const catSheet = getSheet(SHEETS.CATEGORIES);
  if (catSheet.getLastRow() <= 1) {
    const defaultCategories = [
      ['CAT-001', 'Makanan', 'FaUtensils', '#FF6B6B', new Date().toISOString()],
      ['CAT-002', 'Minuman', 'FaCoffee', '#4ECDC4', new Date().toISOString()],
      ['CAT-003', 'Belanja', 'FaShoppingBag', '#45B7D1', new Date().toISOString()],
      ['CAT-004', 'Transport', 'FaCar', '#96CEB4', new Date().toISOString()],
      ['CAT-005', 'Internet', 'FaWifi', '#FFEAA7', new Date().toISOString()],
      ['CAT-006', 'Listrik', 'FaBolt', '#DFE6E9', new Date().toISOString()],
      ['CAT-007', 'Air', 'FaTint', '#74B9FF', new Date().toISOString()],
      ['CAT-008', 'Gaji', 'FaMoneyBillWave', '#00B894', new Date().toISOString()],
      ['CAT-009', 'Bonus', 'FaGift', '#FDCB6E', new Date().toISOString()],
      ['CAT-010', 'Investasi', 'FaChartLine', '#6C5CE7', new Date().toISOString()],
      ['CAT-011', 'Kesehatan', 'FaHeartbeat', '#E17055', new Date().toISOString()],
      ['CAT-012', 'Pendidikan', 'FaBook', '#0984E3', new Date().toISOString()],
      ['CAT-013', 'Hiburan', 'FaGamepad', '#A29BFE', new Date().toISOString()],
      ['CAT-014', 'Lainnya', 'FaEllipsisH', '#B2BEC3', new Date().toISOString()],
    ];
    catSheet.getRange(2, 1, defaultCategories.length, defaultCategories[0].length)
      .setValues(defaultCategories);
  }
  
  Logger.log('✅ Spreadsheet berhasil disiapkan!');
  Logger.log('Sheet yang dibuat: ' + Object.values(SHEETS).join(', '));
}
