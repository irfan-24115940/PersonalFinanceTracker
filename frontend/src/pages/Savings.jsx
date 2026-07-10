import { useState, useEffect } from 'react';
import { useSavings } from '../hooks/useSavings';
import { Card, CardHeader } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { ProgressBar } from '../components/common/ProgressBar';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDateShort, formatDateInput } from '../utils/formatDate';
import { FaPlus, FaEdit, FaTrash, FaBullseye, FaGift, FaTrophy } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { cn } from '../utils/cn';

const initialForm = {
  nama: '',
  target: '',
  terkumpul: '',
  deadline: '',
  status: 'Aktif',
  catatan: ''
};

export const Savings = () => {
  const { savings, fetchSavings, addSavings, updateSavings, deleteSavings } = useSavings();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [isEditing, setIsEditing] = useState(false);
  const [filter, setFilter] = useState('Semua');

  useEffect(() => {
    fetchSavings();
  }, [fetchSavings]);

  const handleOpenModal = (saving = null) => {
    if (saving) {
      setFormData({
        ...saving,
        target: saving.target.toString(),
        terkumpul: saving.terkumpul.toString(),
        deadline: formatDateInput(saving.deadline)
      });
      setIsEditing(true);
      setSelectedId(saving.id);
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
    const success = await deleteSavings(selectedId);
    if (success) {
      setIsConfirmOpen(false);
      fetchSavings();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const wasCompleted = isEditing ? savings.find(s => s.id === selectedId)?.status === 'Tercapai' : false;
    const isNowCompleted = parseFloat(formData.terkumpul) >= parseFloat(formData.target) || formData.status === 'Tercapai';
    
    // Auto update status if target reached
    let submitData = { ...formData };
    if (parseFloat(formData.terkumpul) >= parseFloat(formData.target)) {
      submitData.status = 'Tercapai';
    }

    const success = isEditing 
      ? await updateSavings(selectedId, submitData)
      : await addSavings(submitData);
      
    if (success) {
      setIsModalOpen(false);
      fetchSavings();
      
      // Trigger confetti if newly completed
      if (!wasCompleted && isNowCompleted) {
        triggerConfetti();
      }
    }
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#10b981', '#3b82f6', '#f59e0b']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#10b981', '#3b82f6', '#f59e0b']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const filteredSavings = savings.filter(s => filter === 'Semua' || s.status === filter);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Target Tabungan</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Wujudkan impian Anda dengan menabung</p>
        </div>
        <div className="flex items-center gap-3">
          <Select 
            options={[
              { value: 'Semua', label: 'Semua Status' },
              { value: 'Aktif', label: 'Aktif' },
              { value: 'Tercapai', label: 'Tercapai' }
            ]}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-40"
          />
          <Button onClick={() => handleOpenModal()} icon={FaPlus}>
            Buat Target
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredSavings.length > 0 ? (
          filteredSavings.map((s) => {
            const percentage = Math.min((s.terkumpul / s.target) * 100, 100);
            const isCompleted = percentage >= 100 || s.status === 'Tercapai';
            
            return (
              <Card 
                key={s.id} 
                className={cn(
                  "group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                  isCompleted && "border-primary-200 dark:border-primary-900/30 bg-primary-50/50 dark:bg-primary-900/10"
                )}
              >
                {isCompleted && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary-400 to-transparent opacity-20 rounded-bl-full pointer-events-none"></div>
                )}
                
                <div className="flex justify-between items-start mb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm",
                    isCompleted 
                      ? "bg-gradient-to-tr from-primary-400 to-primary-600 text-white" 
                      : "bg-gradient-to-tr from-blue-500 to-indigo-500 text-white"
                  )}>
                    {isCompleted ? <FaTrophy className="w-6 h-6" /> : <FaBullseye className="w-6 h-6" />}
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleOpenModal(s)}
                      className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors"
                    >
                      <FaEdit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteClick(s.id)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-1 line-clamp-1">{s.nama}</h3>
                
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant={isCompleted ? 'success' : 'info'} className="text-xs">
                    {s.status}
                  </Badge>
                  {s.deadline && (
                    <span className="text-xs text-surface-500 font-medium">
                      Tenggat: <span className="text-surface-700 dark:text-surface-300">{formatDateShort(s.deadline)}</span>
                    </span>
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-surface-600 dark:text-surface-400">{formatCurrency(s.terkumpul)}</span>
                    <span className="text-surface-900 dark:text-white">{formatCurrency(s.target)}</span>
                  </div>
                  <ProgressBar 
                    percentage={percentage} 
                    variant={isCompleted ? 'success' : 'auto'} 
                  />
                  <div className="text-right">
                    <span className={cn("text-xs font-bold", isCompleted ? "text-primary-500" : "text-blue-500")}>
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
                
                {s.catatan && (
                  <p className="text-xs text-surface-500 bg-surface-50 dark:bg-surface-800/50 p-3 rounded-xl line-clamp-2">
                    {s.catatan}
                  </p>
                )}
                
                {!isCompleted && (
                  <Button 
                    variant="outline" 
                    fullWidth 
                    className="mt-4 border-dashed"
                    onClick={() => {
                      setFormData({
                        ...s,
                        target: s.target.toString(),
                        terkumpul: s.terkumpul.toString(),
                        deadline: formatDateInput(s.deadline)
                      });
                      setIsEditing(true);
                      setSelectedId(s.id);
                      setIsModalOpen(true);
                    }}
                  >
                    Tambah Tabungan
                  </Button>
                )}
              </Card>
            );
          })
        ) : (
          <div className="col-span-full">
            <EmptyState 
              title="Tidak ada target tabungan" 
              message="Buat target impian seperti Beli Laptop, Liburan, atau Dana Darurat."
              action={() => handleOpenModal()}
              actionText="Buat Target Pertama"
              icon={FaGift}
            />
          </div>
        )}
      </div>

      {/* Form Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? 'Edit Target Tabungan' : 'Buat Target Baru'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Nama Impian / Target" 
            placeholder="Contoh: Liburan ke Bali"
            required 
            value={formData.nama}
            onChange={(e) => setFormData({...formData, nama: e.target.value})}
          />
          <Input 
            label="Target Nominal" 
            type="number" 
            min="0"
            placeholder="Rp 0"
            required 
            value={formData.target}
            onChange={(e) => setFormData({...formData, target: e.target.value})}
          />
          <Input 
            label="Terkumpul Saat Ini" 
            type="number" 
            min="0"
            placeholder="Rp 0"
            required 
            value={formData.terkumpul}
            onChange={(e) => setFormData({...formData, terkumpul: e.target.value})}
          />
          <Input 
            label="Tenggat Waktu / Deadline (Opsional)" 
            type="date" 
            value={formData.deadline}
            onChange={(e) => setFormData({...formData, deadline: e.target.value})}
          />
          <Select 
            label="Status" 
            options={[
              { value: 'Aktif', label: 'Aktif' },
              { value: 'Tercapai', label: 'Tercapai' },
              { value: 'Batal', label: 'Batal' }
            ]}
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
        title="Hapus Target"
        message="Apakah Anda yakin ingin menghapus target tabungan ini?"
      />
    </div>
  );
};
