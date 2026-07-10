/**
 * Savings Goals Service
 */

const gas = require('./googleSheetsService');
const { getCurrentTimestamp } = require('../utils/dateHelpers');
const { generateSavingsId } = require('../helpers/validators');

const getAll = async () => {
  const savings = await gas.getSavings();
  return Array.isArray(savings) ? savings : [];
};

const getWithProgress = async () => {
  const savings = await getAll();
  return savings.map(s => {
    const target = parseFloat(s.target || 0);
    const terkumpul = parseFloat(s.terkumpul || 0);
    const percentage = target > 0 ? Math.min((terkumpul / target) * 100, 100) : 0;
    const isAchieved = percentage >= 100;
    const remaining = Math.max(target - terkumpul, 0);
    
    return {
      ...s,
      percentage: parseFloat(percentage.toFixed(1)),
      isAchieved,
      remaining,
    };
  });
};

const create = async (data) => {
  const savings = {
    id: generateSavingsId(),
    nama: data.nama,
    target: parseFloat(data.target),
    terkumpul: parseFloat(data.terkumpul || 0),
    deadline: data.deadline || '',
    status: 'Aktif',
    catatan: data.catatan || '',
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  const result = await gas.addSavings(savings);
  return { ...savings, ...result };
};

const update = async (id, data) => {
  const terkumpul = parseFloat(data.terkumpul || 0);
  const target = parseFloat(data.target || 0);
  const status = terkumpul >= target ? 'Tercapai' : 'Aktif';
  
  return await gas.updateSavings({ 
    id, 
    ...data, 
    terkumpul,
    status,
    updatedAt: getCurrentTimestamp() 
  });
};

const remove = async (id) => {
  return await gas.deleteSavings(id);
};

module.exports = { getAll, getWithProgress, create, update, remove };
