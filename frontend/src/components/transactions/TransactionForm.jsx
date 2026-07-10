import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';
import { TRANSACTION_TYPES, TRANSACTION_STATUS } from '../../utils/constants';

export const TransactionForm = ({ formData, setFormData, categories, onSubmit, onCancel, isEditing }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input 
        label="Tanggal" 
        type="date" 
        required 
        value={formData.tanggal}
        onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
      />
      <Input 
        label="Nama Transaksi" 
        placeholder="Makan siang, Gaji, dll"
        required 
        value={formData.nama}
        onChange={(e) => setFormData({...formData, nama: e.target.value})}
      />
      <div className="grid grid-cols-2 gap-4">
        <Select 
          label="Jenis" 
          options={TRANSACTION_TYPES}
          required
          value={formData.jenis}
          onChange={(e) => setFormData({...formData, jenis: e.target.value})}
        />
        <Select 
          label="Kategori" 
          options={categories.map(c => ({ value: c.nama, label: c.nama }))}
          required
          value={formData.kategori}
          onChange={(e) => setFormData({...formData, kategori: e.target.value})}
        />
      </div>
      <Input 
        label="Nominal" 
        type="number" 
        min="0"
        placeholder="Rp 0"
        required 
        value={formData.nominal}
        onChange={(e) => setFormData({...formData, nominal: e.target.value})}
      />
      <Select 
        label="Status" 
        options={TRANSACTION_STATUS}
        required
        value={formData.status}
        onChange={(e) => setFormData({...formData, status: e.target.value})}
      />
      <div className="flex flex-col">
        <label className="label">Catatan (Opsional)</label>
        <textarea
          className="input-field min-h-[100px] resize-y p-3"
          placeholder="Tambahkan catatan jika perlu..."
          value={formData.catatan}
          onChange={(e) => setFormData({...formData, catatan: e.target.value})}
        ></textarea>
      </div>
      <div className="pt-4 flex justify-end gap-3">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit" variant="primary">
          Simpan
        </Button>
      </div>
    </form>
  );
};
