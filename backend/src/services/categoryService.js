/**
 * Category Service
 */

const gas = require('./googleSheetsService');
const { getCurrentTimestamp } = require('../utils/dateHelpers');
const { generateCategoryId } = require('../helpers/validators');
const { DEFAULT_CATEGORIES } = require('../config/constants');

const getAll = async () => {
  const categories = await gas.getCategories();
  if (!Array.isArray(categories)) return [];
  // Normalize: map 'color' → 'warna' so frontend stays consistent
  return categories.map(c => ({
    ...c,
    warna: c.warna || c.color || '#6366f1',
    jenis: c.jenis || 'Pengeluaran',
  }));
};

const create = async (data) => {
  const category = {
    id: generateCategoryId(),
    nama: data.nama,
    jenis: data.jenis || 'Pengeluaran',
    icon: data.icon || 'FaTag',
    color: data.warna || data.color || '#6366f1',  // GAS uses 'color'
    warna: data.warna || data.color || '#6366f1',  // keep for frontend
    createdAt: getCurrentTimestamp(),
  };
  const result = await gas.addCategory(category);
  return { ...category, ...result };
};

const update = async (id, data) => {
  // Map warna → color for GAS storage
  const updateData = {
    id,
    ...data,
    color: data.warna || data.color,
    updatedAt: getCurrentTimestamp(),
  };
  return await gas.updateCategory(updateData);
};

const remove = async (id) => {
  return await gas.deleteCategory(id);
};

const seedDefaults = async () => {
  const existing = await getAll();
  if (existing.length === 0) {
    for (const cat of DEFAULT_CATEGORIES) {
      await create(cat);
    }
  }
};

module.exports = { getAll, create, update, remove, seedDefaults };
