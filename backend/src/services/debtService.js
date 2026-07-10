/**
 * Debt Service
 */

const gas = require('./googleSheetsService');
const { getCurrentTimestamp, isPastDue, getDaysUntilDue } = require('../utils/dateHelpers');
const { generateDebtId } = require('../helpers/validators');

const getAll = async () => {
  const debts = await gas.getDebts();
  return Array.isArray(debts) ? debts : [];
};

const getWithStatus = async () => {
  const debts = await getAll();
  return debts.map(d => ({
    ...d,
    isPastDue: d.status !== 'Lunas' && isPastDue(d.jatuhTempo),
    daysUntilDue: getDaysUntilDue(d.jatuhTempo),
  }));
};

const getSummary = async () => {
  const debts = await getWithStatus();
  
  const totalHutang = debts
    .filter(d => d.jenis === 'Hutang' && d.status !== 'Lunas')
    .reduce((sum, d) => sum + parseFloat(d.nominal || 0), 0);
  
  const totalPiutang = debts
    .filter(d => d.jenis === 'Piutang' && d.status !== 'Lunas')
    .reduce((sum, d) => sum + parseFloat(d.nominal || 0), 0);
  
  const overdueDebts = debts.filter(d => d.isPastDue && d.status !== 'Lunas');
  
  return { totalHutang, totalPiutang, overdueDebts, debts };
};

const create = async (data) => {
  const debt = {
    id: generateDebtId(),
    nama: data.nama,
    jenis: data.jenis,
    nominal: parseFloat(data.nominal),
    tanggal: data.tanggal,
    jatuhTempo: data.jatuhTempo || '',
    status: data.status || 'Aktif',
    catatan: data.catatan || '',
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  const result = await gas.addDebt(debt);
  return { ...debt, ...result };
};

const update = async (id, data) => {
  return await gas.updateDebt({ id, ...data, updatedAt: getCurrentTimestamp() });
};

const remove = async (id) => {
  return await gas.deleteDebt(id);
};

module.exports = { getAll, getWithStatus, getSummary, create, update, remove };
