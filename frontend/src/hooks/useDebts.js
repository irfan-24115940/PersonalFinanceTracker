import { useState, useCallback } from 'react';
import { debtService } from '../services/debtService';
import toast from 'react-hot-toast';

export const useDebts = () => {
  const [debts, setDebts] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDebts = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      const res = await debtService.getAll(params);
      if (res.success) {
        setDebts(res.data);
      }
    } catch (err) {
      setError(err.message || 'Gagal memuat data hutang piutang');
      toast.error('Gagal memuat data hutang piutang');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSummary = useCallback(async () => {
    try {
      const res = await debtService.getSummary();
      if (res.success) {
        setSummary(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch debt summary', err);
    }
  }, []);

  const addDebt = async (data) => {
    try {
      const res = await debtService.create(data);
      if (res.success) {
        toast.success('Data berhasil ditambahkan');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menambah data');
      return false;
    }
  };

  const updateDebt = async (id, data) => {
    try {
      const res = await debtService.update(id, data);
      if (res.success) {
        toast.success('Data berhasil diperbarui');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal memperbarui data');
      return false;
    }
  };

  const deleteDebt = async (id) => {
    try {
      const res = await debtService.delete(id);
      if (res.success) {
        toast.success('Data berhasil dihapus');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menghapus data');
      return false;
    }
  };

  return { 
    debts, 
    summary,
    loading, 
    error, 
    fetchDebts, 
    fetchSummary,
    addDebt, 
    updateDebt, 
    deleteDebt 
  };
};
