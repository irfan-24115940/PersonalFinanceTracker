import { useEffect, useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useCategories } from '../hooks/useCategories';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { formatDateInput, CURRENT_MONTH, CURRENT_YEAR } from '../utils/formatDate';
import { FaPlus } from 'react-icons/fa';
import { TransactionList } from '../components/transactions/TransactionList';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { TransactionFilters } from '../components/transactions/TransactionFilters';

const initialForm = {
  tanggal: formatDateInput(new Date()),
  nama: '',
  kategori: '',
  jenis: 'Pengeluaran',
  nominal: '',
  status: 'Lunas',
  catatan: ''
};

export const Transactions = () => {
  const { transactions, fetchTransactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const { categories } = useCategories();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [isEditing, setIsEditing] = useState(false);
  
  // Filters
  const [month, setMonth] = useState(CURRENT_MONTH);
  const [year, setYear] = useState(CURRENT_YEAR);
  const [search, setSearch] = useState('');
  const [kategori, setKategori] = useState('');
  const [jenis, setJenis] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    fetchTransactions({ month, year, search, kategori, jenis, sort });
  }, [fetchTransactions, month, year, search, kategori, jenis, sort]);

  const handleOpenModal = (transaction = null) => {
    if (transaction) {
      setFormData({
        ...transaction,
        tanggal: formatDateInput(transaction.tanggal),
        nominal: transaction.nominal.toString()
      });
      setIsEditing(true);
      setSelectedId(transaction.id);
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
    const success = await deleteTransaction(selectedId);
    if (success) {
      setIsConfirmOpen(false);
      fetchTransactions({ month, year, search, kategori, jenis, sort });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = isEditing 
      ? await updateTransaction(selectedId, formData)
      : await addTransaction(formData);
      
    if (success) {
      setIsModalOpen(false);
      fetchTransactions({ month, year, search, kategori, jenis, sort });
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Transaksi</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Kelola semua pemasukan dan pengeluaran</p>
        </div>
        <Button onClick={() => handleOpenModal()} icon={FaPlus}>
          Tambah Transaksi
        </Button>
      </div>

      <Card>
        <TransactionFilters 
          search={search} setSearch={setSearch}
          month={month} setMonth={setMonth}
          year={year} setYear={setYear}
          jenis={jenis} setJenis={setJenis}
          sort={sort} setSort={setSort}
        />

        <TransactionList 
          transactions={transactions} 
          onEdit={handleOpenModal} 
          onDelete={handleDeleteClick} 
        />
      </Card>

      {/* Form Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? 'Edit Transaksi' : 'Tambah Transaksi'}
      >
        <TransactionForm 
          formData={formData}
          setFormData={setFormData}
          categories={categories}
          isEditing={isEditing}
          onSubmit={handleSubmit}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Transaksi"
        message="Apakah Anda yakin ingin menghapus transaksi ini? Data yang sudah dihapus tidak dapat dikembalikan."
      />
    </div>
  );
};
