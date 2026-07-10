import { useState } from 'react';
import { useCategories } from '../hooks/useCategories';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { TRANSACTION_TYPES } from '../utils/constants';
import { FaPlus, FaEdit, FaTrash, FaTags } from 'react-icons/fa';

const initialForm = {
  nama: '',
  jenis: 'Pengeluaran',
  icon: 'FaTags',
  warna: '#6366f1'
};

export const Categories = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useCategories();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [isEditing, setIsEditing] = useState(false);

  const handleOpenModal = (category = null) => {
    if (category) {
      setFormData(category);
      setIsEditing(true);
      setSelectedId(category.id);
    } else {
      setFormData(initialForm);
      setIsEditing(false);
      setSelectedId(null);
    }
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    const success = await deleteCategory(selectedId);
    if (success) {
      setIsConfirmOpen(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = isEditing 
      ? await updateCategory(selectedId, formData)
      : await addCategory(formData);
      
    if (success) {
      setIsModalOpen(false);
    }
  };

  const pemasukan = categories.filter(c => c.jenis === 'Pemasukan');
  const pengeluaran = categories.filter(c => c.jenis === 'Pengeluaran');

  const renderCategoryList = (list, title) => (
    <Card className="mb-6">
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-xl font-bold text-surface-900 dark:text-white">{title}</h2>
        <span className="px-2.5 py-1 bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 text-xs font-bold rounded-full">
          {list.length}
        </span>
      </div>

      {list.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {list.map((c) => (
            <div key={c.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl border border-surface-200 dark:border-surface-700 hover:shadow-md transition-shadow group">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm"
                  style={{ backgroundColor: c.warna || '#6366f1' }}
                >
                  <FaTags className="w-4 h-4" />
                </div>
                <span className="font-semibold text-surface-900 dark:text-white">{c.nama}</span>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleOpenModal(c)}
                  className="p-2 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors"
                >
                  <FaEdit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDeleteClick(c.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title={`Tidak ada kategori ${title.toLowerCase()}`} />
      )}
    </Card>
  );

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Kategori</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Kelola kategori transaksi Anda</p>
        </div>
        <Button onClick={() => handleOpenModal()} icon={FaPlus}>
          Tambah Kategori
        </Button>
      </div>

      {renderCategoryList(pengeluaran, 'Pengeluaran')}
      {renderCategoryList(pemasukan, 'Pemasukan')}

      {/* Form Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? 'Edit Kategori' : 'Tambah Kategori'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Nama Kategori" 
            placeholder="Makanan, Transportasi, dll"
            required 
            value={formData.nama}
            onChange={(e) => setFormData({...formData, nama: e.target.value})}
          />
          <Select 
            label="Jenis" 
            options={TRANSACTION_TYPES}
            required
            value={formData.jenis}
            onChange={(e) => setFormData({...formData, jenis: e.target.value})}
          />
          <div className="flex flex-col">
            <label className="label">Warna</label>
            <div className="flex items-center gap-4">
              <input 
                type="color" 
                className="w-12 h-12 p-1 rounded-xl cursor-pointer bg-surface-50 border border-surface-200" 
                value={formData.warna}
                onChange={(e) => setFormData({...formData, warna: e.target.value})}
              />
              <span className="text-sm font-medium uppercase text-surface-600">{formData.warna}</span>
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Kategori"
        message="Apakah Anda yakin ingin menghapus kategori ini? Transaksi yang menggunakan kategori ini mungkin terpengaruh."
      />
    </div>
  );
};
