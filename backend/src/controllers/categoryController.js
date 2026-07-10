/**
 * Category Controller
 */

const categoryService = require('../services/categoryService');
const { sendSuccess, sendCreated, sendError } = require('../utils/response');
const logger = require('../utils/logger');

const getAll = async (req, res) => {
  try {
    const categories = await categoryService.getAll();
    return sendSuccess(res, categories, 'Kategori berhasil diambil');
  } catch (error) {
    logger.error('Get categories error:', error);
    return sendError(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const result = await categoryService.create(req.body);
    return sendCreated(res, result, 'Kategori berhasil ditambahkan');
  } catch (error) {
    logger.error('Create category error:', error);
    return sendError(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const result = await categoryService.update(req.params.id, req.body);
    return sendSuccess(res, result, 'Kategori berhasil diperbarui');
  } catch (error) {
    logger.error('Update category error:', error);
    return sendError(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    await categoryService.remove(req.params.id);
    return sendSuccess(res, null, 'Kategori berhasil dihapus');
  } catch (error) {
    logger.error('Delete category error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getAll, create, update, remove };
