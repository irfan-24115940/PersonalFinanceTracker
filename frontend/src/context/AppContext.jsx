import { createContext, useState, useEffect, useCallback } from 'react';
import { categoryService } from '../services/categoryService';
import toast from 'react-hot-toast';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Wrap in useCallback to keep stable reference across renders
  const fetchCategories = useCallback(async () => {
    // Don't fetch if there's no auth token (prevents loop on login page)
    const token = localStorage.getItem('finance_token');
    if (!token) return;

    try {
      setLoading(true);
      const res = await categoryService.getAll();
      if (res.success) {
        setCategories(res.data);
      }
    } catch (err) {
      // Silently fail — don't call setError to avoid triggering re-renders
      console.error('Failed to fetch categories:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const addCategory = async (data) => {
    try {
      const res = await categoryService.create(data);
      if (res.success) {
        // Refetch to get fresh data from server
        await fetchCategories();
        toast.success('Kategori berhasil ditambahkan');
        return true;
      }
      toast.error(res.message || 'Gagal menambah kategori');
      return false;
    } catch (err) {
      toast.error('Gagal menambah kategori');
      return false;
    }
  };

  const updateCategory = async (id, data) => {
    try {
      const res = await categoryService.update(id, data);
      if (res.success) {
        setCategories(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
        toast.success('Kategori berhasil diperbarui');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal memperbarui kategori');
      return false;
    }
  };

  const deleteCategory = async (id) => {
    try {
      const res = await categoryService.delete(id);
      if (res.success) {
        setCategories(prev => prev.filter(c => c.id !== id));
        toast.success('Kategori berhasil dihapus');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Gagal menghapus kategori');
      return false;
    }
  };

  return (
    <AppContext.Provider 
      value={{ 
        categories, 
        loading, 
        error, 
        fetchCategories,
        addCategory,
        updateCategory,
        deleteCategory
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
