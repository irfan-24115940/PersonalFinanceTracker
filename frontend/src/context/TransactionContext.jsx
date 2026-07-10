import { createContext, useState, useCallback } from 'react';
import { transactionService } from '../services/transactionService';
import toast from 'react-hot-toast';

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      const res = await transactionService.getAll(params);
      if (res.success) {
        setTransactions(res.data);
      }
    } catch (err) {
      setError(err.message || 'Gagal memuat transaksi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTransaction = async (data) => {
    try {
      const res = await transactionService.create(data);
      if (res.success) {
        toast.success('Transaksi berhasil ditambahkan');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menambah transaksi');
      return false;
    }
  };

  const updateTransaction = async (id, data) => {
    try {
      const res = await transactionService.update(id, data);
      if (res.success) {
        toast.success('Transaksi berhasil diperbarui');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal memperbarui transaksi');
      return false;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      const res = await transactionService.delete(id);
      if (res.success) {
        toast.success('Transaksi berhasil dihapus');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menghapus transaksi');
      return false;
    }
  };

  return (
    <TransactionContext.Provider 
      value={{ 
        transactions, 
        loading, 
        error, 
        fetchTransactions,
        addTransaction,
        updateTransaction,
        deleteTransaction
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};
