import { useState, useCallback } from 'react';
import { budgetService } from '../services/budgetService';
import toast from 'react-hot-toast';

export const useBudget = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBudgets = useCallback(async (month, year) => {
    try {
      setLoading(true);
      const res = await budgetService.getAll(month, year);
      if (res.success) {
        setBudgets(res.data);
      }
    } catch (err) {
      setError(err.message || 'Gagal memuat data budget');
      toast.error('Gagal memuat data budget');
    } finally {
      setLoading(false);
    }
  }, []);

  const addBudget = async (data) => {
    try {
      const res = await budgetService.create(data);
      if (res.success) {
        toast.success('Budget berhasil ditambahkan');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menambah budget');
      return false;
    }
  };

  const updateBudget = async (id, data) => {
    try {
      const res = await budgetService.update(id, data);
      if (res.success) {
        toast.success('Budget berhasil diperbarui');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal memperbarui budget');
      return false;
    }
  };

  const deleteBudget = async (id) => {
    try {
      const res = await budgetService.delete(id);
      if (res.success) {
        toast.success('Budget berhasil dihapus');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menghapus budget');
      return false;
    }
  };

  return { budgets, loading, error, fetchBudgets, addBudget, updateBudget, deleteBudget };
};
