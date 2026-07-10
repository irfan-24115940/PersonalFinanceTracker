import { useState, useEffect } from 'react';
import { useDebts } from '../hooks/useDebts';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { StatCard } from '../components/dashboard/StatCard';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDateShort, formatDateInput } from '../utils/formatDate';
import { DEBT_TYPES, DEBT_STATUS } from '../utils/constants';
import { FaPlus, FaEdit, FaTrash, FaHandshake, FaArrowDown, FaArrowUp } from 'react-icons/fa';
import { cn } from '../utils/cn';

const initialForm = {
  nama: '',
  jenis: 'Hutang',
  nominal: '',
  tanggal: formatDateInput(new Date()),
  jatuhTempo: '',
  status: 'Aktif',
  catatan: ''
};

export const Debts = () => {
  const { debts, summary, fetchDebts, fetchSummary, addDebt, updateDebt, deleteDebt } = useDebts();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [isEditing, setIsEditing] = useState(false);
  
  // Filters
  const [filterJenis, setFilterJenis] = useState('');
  const [filterStatus, setFilterStatus] = useState('Aktif');

  useEffect(() => {
    fetchDebts({ jenis: filterJenis, status: filterStatus });
    fetchSummary();
  }, [fetchDebts, fetchSummary, filterJenis, filterStatus]);

  const handleOpenModal = (debt = null) => {
    if (debt) {
      setFormData({
        ...debt,
        nominal: debt.nominal.toString(),
        tanggal: formatDateInput(debt.tanggal),
        jatuhTempo: formatDateInput(debt.jatuhTempo)
      });
      setIsEditing(true);
      setSelectedId(debt.id);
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
    const success = await deleteDebt(selectedId);
    if (success) {
      setIsConfirmOpen(false);
      fetchDebts({ jenis: filterJenis, status: filterStatus });
      fetchSummary();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = isEditing 
      ? await updateDebt(selectedId, formData)
      : await addDebt(formData);
      
    if (success) {
      setIsModalOpen(false);
      fetchDebts({ jenis: filterJenis, status: filterStatus });
      fetchSummary();
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Hutang & Piutang</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Catat dan kelola pinjaman atau uang yang dipinjamkan</p>
        </div>
        <Button onClick={() => handleOpenModal()} icon={FaPlus}>
          Catat Baru
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard 
          title="Total Hutang Saya" 
          amount={summary?.totalHutang || 0} 
          icon={FaArrowDown} 
          type="debt" 
        />
        <StatCard 
          title="Total Piutang (Uang Saya di Orang)" 
          amount={summary?.totalPiutang || 0} 
          icon={FaArrowUp} 
          type="income" 
        />
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Select 
            options={[
              { value: '', label: 'Semua Jenis' },
              ...DEBT_TYPES
            ]}
            value={filterJenis}
            onChange={(e) => setFilterJenis(e.target.value)}
            className="sm:w-48"
          />
          <Select 
            options={[
              { value: '', label: 'Semua Status' },
              ...DEBT_STATUS
            ]}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="sm:w-48"
          />
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm text-surface-600 dark:text-surface-300">
            <thead className="bg-surface-50 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 font-medium border-b border-surface-200 dark:border-surface-700">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">Nama / Pihak</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3 text-right">Nominal</th>
                <th className="px-4 py-3">Tanggal Pinjam</th>
                <th className="px-4 py-3">Jatuh Tempo</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-800/60">
              {debts.length > 0 ? (
                debts.map((d) => {
                  const isLate = d.status === 'Aktif' && d.jatuhTempo && new Date(d.jatuhTempo) < new Date();
                  return (
                    <tr key={d.id} className={cn("transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50", isLate && "bg-red-50/50 dark:bg-red-900/10")}>
                      <td className="px-4 py-3 font-medium text-surface-900 dark:text-white">
                        {d.nama}
                        {isLate && <span className="ml-2 text-[10px] font-bold text-red-500 bg-red-100 dark:bg-red-900/30 px-1.5 py-0.5 rounded">TERLAMBAT</span>}
                      </td>
                      <td className="px-4 py-3">
                        <Badge 
                          variant={d.jenis === 'Piutang' ? 'success' : 'danger'}
                          icon={d.jenis === 'Piutang' ? FaArrowUp : FaArrowDown}
                        >
                          {d.jenis}
                        </Badge>
                      </td>
                      <td className={`px-4 py-3 text-right font-bold ${d.jenis === 'Piutang' ? 'text-primary-600 dark:text-primary-400' : 'text-red-600 dark:text-red-400'}`}>
                        {formatCurrency(d.nominal)}
                      </td>
                      <td className="px-4 py-3">{formatDateShort(d.tanggal)}</td>
                      <td className={cn("px-4 py-3", isLate && "text-red-600 font-medium")}>
                        {d.jatuhTempo ? formatDateShort(d.jatuhTempo) : '-'}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={d.status === 'Lunas' ? 'success' : 'warning'}>
                          {d.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => handleOpenModal(d)}
                            className="p-2 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors"
                          >
                            <FaEdit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteClick(d.id)}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                          >
                            <FaTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="py-8">
                    <EmptyState 
                      title="Tidak ada data"
                      message="Anda belum memiliki catatan hutang atau piutang."
                      icon={FaHandshake}
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="md:hidden space-y-4">
          {debts.length > 0 ? (
            debts.map((d) => {
              const isLate = d.status === 'Aktif' && d.jatuhTempo && new Date(d.jatuhTempo) < new Date();
              return (
                <div key={d.id} className={cn("p-4 border rounded-xl shadow-sm", isLate ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-900/30' : 'bg-white dark:bg-surface-900 border-surface-200 dark:border-surface-800')}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-surface-900 dark:text-white">{d.nama}</h4>
                        {isLate && <span className="text-[10px] font-bold text-red-500 bg-red-100 px-1.5 py-0.5 rounded">TERLAMBAT</span>}
                      </div>
                      <p className="text-xs text-surface-500 mt-1">Tgl Pinjam: {formatDateShort(d.tanggal)}</p>
                    </div>
                    <Badge 
                      variant={d.jenis === 'Piutang' ? 'success' : 'danger'}
                      className="text-[10px]"
                    >
                      {d.jenis}
                    </Badge>
                  </div>
                  
                  <div className="mb-3">
                    <p className={`text-lg font-bold ${d.jenis === 'Piutang' ? 'text-primary-600 dark:text-primary-400' : 'text-red-600 dark:text-red-400'}`}>
                      {formatCurrency(d.nominal)}
                    </p>
                    {d.jatuhTempo && (
                      <p className={`text-xs mt-1 ${isLate ? 'text-red-600 font-medium' : 'text-surface-500'}`}>
                        Jatuh Tempo: {formatDateShort(d.jatuhTempo)}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-surface-100 dark:border-surface-800">
                    <Badge variant={d.status === 'Lunas' ? 'success' : 'warning'}>
                      {d.status}
                    </Badge>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleOpenModal(d)}
                        className="p-2 bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 rounded-lg"
                      >
                        <FaEdit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(d.id)}
                        className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg"
                      >
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <EmptyState icon={FaHandshake} />
          )}
        </div>
      </Card>

      {/* Form Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? 'Edit Catatan' : 'Catat Hutang/Piutang'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Nama / Pihak Terkait" 
            placeholder="Contoh: Budi, Pinjol, dll"
            required 
            value={formData.nama}
            onChange={(e) => setFormData({...formData, nama: e.target.value})}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select 
              label="Jenis" 
              options={DEBT_TYPES}
              required
              value={formData.jenis}
              onChange={(e) => setFormData({...formData, jenis: e.target.value})}
            />
            <Input 
              label="Nominal" 
              type="number" 
              min="0"
              placeholder="Rp 0"
              required 
              value={formData.nominal}
              onChange={(e) => setFormData({...formData, nominal: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Tanggal Pinjam" 
              type="date" 
              required 
              value={formData.tanggal}
              onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
            />
            <Input 
              label="Jatuh Tempo (Opsional)" 
              type="date" 
              value={formData.jatuhTempo}
              onChange={(e) => setFormData({...formData, jatuhTempo: e.target.value})}
            />
          </div>
          <Select 
            label="Status" 
            options={DEBT_STATUS}
            required
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value})}
          />
          <div className="flex flex-col">
            <label className="label">Catatan (Opsional)</label>
            <textarea
              className="input-field min-h-[80px] resize-y p-3"
              placeholder="Tambahkan catatan jika perlu..."
              value={formData.catatan}
              onChange={(e) => setFormData({...formData, catatan: e.target.value})}
            ></textarea>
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
        title="Hapus Data"
        message="Apakah Anda yakin ingin menghapus catatan ini?"
      />
    </div>
  );
};
