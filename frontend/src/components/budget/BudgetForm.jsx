import { Select } from '../common/Select';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

export const BudgetForm = ({ formData, setFormData, isEditing, availableCategories, onSubmit, onCancel }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Select 
        label="Kategori Pengeluaran" 
        options={availableCategories.map(c => ({ value: c.nama, label: c.nama }))}
        required
        value={formData.kategori}
        onChange={(e) => setFormData({...formData, kategori: e.target.value})}
        disabled={isEditing}
      />
      <Input 
        label="Batas Maksimal (Nominal)" 
        type="number" 
        min="0"
        placeholder="Rp 0"
        required 
        value={formData.nominal}
        onChange={(e) => setFormData({...formData, nominal: e.target.value})}
      />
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
