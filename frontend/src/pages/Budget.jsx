import { useState, useEffect } from 'react';
import { useBudget } from '../hooks/useBudget';
import { useCategories } from '../hooks/useCategories';
import { Card, CardHeader } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Select } from '../components/common/Select';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { formatCurrency } from '../utils/formatCurrency';
import { CURRENT_MONTH, CURRENT_YEAR, MONTHS, getYearOptions } from '../utils/formatDate';
import { FaPlus } from 'react-icons/fa';
import { BudgetList } from '../components/budget/BudgetList';
import { BudgetForm } from '../components/budget/BudgetForm';

const initialForm = {
  kategori: '',
  nominal: ''
};

export const Budget = () => {
  const [month, setMonth] = useState(CURRENT_MONTH);
  const [year, setYear] = useState(CURRENT_YEAR);
  
  const { budgets, fetchBudgets, addBudget, updateBudget, deleteBudget } = useBudget();
  const { categories } = useCategories();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchBudgets(month, year);
  }, [fetchBudgets, month, year]);

  const pengeluaranCategories = categories.filter(c => c.jenis === 'Pengeluaran');
  
  // Filter out categories that already have budgets for the current month
  // unless we're editing an existing budget
  const availableCategories = pengeluaranCategories.filter(
    c => isEditing || !budgets.find(b => b.kategori === c.nama)
  );

  const handleOpenModal = (budget = null) => {
    if (budget) {
      setFormData({
        ...budget,
        nominal: budget.nominal.toString()
      });
      setIsEditing(true);
      setSelectedId(budget.id);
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
    const success = await deleteBudget(selectedId);
    if (success) {
      setIsConfirmOpen(false);
      fetchBudgets(month, year);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData, bulan: month, tahun: year };
    
    const success = isEditing 
      ? await updateBudget(selectedId, dataToSubmit)
      : await addBudget(dataToSubmit);
      
    if (success) {
      setIsModalOpen(false);
      fetchBudgets(month, year);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Budget Bulanan</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Batasi pengeluaran Anda agar tetap hemat</p>
        </div>
        <div className="flex items-center gap-3">
          <Select 
            options={MONTHS}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-40"
          />
          <Select 
            options={getYearOptions().map(y => ({ value: y, label: y }))}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-32"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader 
              title="Daftar Budget" 
              action={
                <Button onClick={() => handleOpenModal()} icon={FaPlus} size="sm">
                  Tambah
                </Button>
              }
            />
            
            <BudgetList 
              budgets={budgets} 
              onEdit={handleOpenModal} 
              onDelete={handleDeleteClick} 
              onCreate={() => handleOpenModal()} 
            />
          </Card>
        </div>
        
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-gradient-to-br from-primary-600 to-primary-700 text-white border-none shadow-xl">
            <h3 className="text-xl font-bold mb-2">Tips Hemat</h3>
            <p className="text-primary-100 text-sm mb-6 leading-relaxed">
              Atur budget untuk kategori pengeluaran terbesar Anda. Mengontrol pengeluaran kecil sehari-hari dapat memberikan dampak besar pada akhir bulan.
            </p>
            <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
              <div className="text-sm font-semibold mb-1 opacity-80 uppercase tracking-wider">Total Budget Bulan Ini</div>
              <div className="text-3xl font-bold">
                {formatCurrency(budgets.reduce((sum, b) => sum + parseFloat(b.nominal), 0))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Form Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? 'Edit Budget' : 'Tambah Budget'}
      >
        <BudgetForm 
          formData={formData} 
          setFormData={setFormData} 
          isEditing={isEditing} 
          availableCategories={availableCategories} 
          onSubmit={handleSubmit} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Budget"
        message="Apakah Anda yakin ingin menghapus budget ini? Batasan pengeluaran untuk kategori ini akan dihilangkan."
      />
    </div>
  );
};
