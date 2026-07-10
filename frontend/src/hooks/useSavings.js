import { useState, useCallback } from 'react';
import { savingsService } from '../services/savingsService';
import toast from 'react-hot-toast';

export const useSavings = () => {
  const [savings, setSavings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSavings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await savingsService.getAll();
      if (res.success) {
        setSavings(res.data);
      }
    } catch (err) {
      setError(err.message || 'Gagal memuat target tabungan');
      toast.error('Gagal memuat target tabungan');
    } finally {
      setLoading(false);
    }
  }, []);

  const addSavings = async (data) => {
    try {
      const res = await savingsService.create(data);
      if (res.success) {
        toast.success('Target tabungan berhasil ditambahkan');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menambah target tabungan');
      return false;
    }
  };

  const updateSavings = async (id, data) => {
    try {
      const res = await savingsService.update(id, data);
      if (res.success) {
        toast.success('Target tabungan berhasil diperbarui');
        // Check if achieved for confetti
        const target = parseFloat(data.target || 0);
        const terkumpul = parseFloat(data.terkumpul || 0);
        if (terkumpul >= target) {
          toast.success('Selamat! Target tabungan Anda tercapai! 🎉', { duration: 5000 });
        }
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal memperbarui target tabungan');
      return false;
    }
  };

  const deleteSavings = async (id) => {
    try {
      const res = await savingsService.delete(id);
      if (res.success) {
        toast.success('Target tabungan berhasil dihapus');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menghapus target tabungan');
      return false;
    }
  };

  return { savings, loading, error, fetchSavings, addSavings, updateSavings, deleteSavings };
};
