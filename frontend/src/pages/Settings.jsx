import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Card, CardHeader } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { ThemeToggle } from '../components/layout/ThemeToggle';
import toast from 'react-hot-toast';
import { FaLock, FaPalette, FaDatabase, FaShieldAlt } from 'react-icons/fa';

export const Settings = () => {
  const { logout } = useAuth();
  
  const [pinData, setPinData] = useState({
    currentPin: '',
    newPin: '',
    confirmPin: ''
  });
  const [loading, setLoading] = useState(false);

  const handlePinChange = async (e) => {
    e.preventDefault();
    
    if (pinData.newPin !== pinData.confirmPin) {
      toast.error('PIN baru dan konfirmasi tidak cocok');
      return;
    }
    
    if (pinData.newPin.length < 4) {
      toast.error('PIN minimal 4 karakter');
      return;
    }

    setLoading(true);
    try {
      // Import api locally here to avoid circular dependencies if any
      const api = (await import('../services/api')).default;
      const { data } = await api.post('/auth/change-pin', {
        currentPin: pinData.currentPin,
        newPin: pinData.newPin
      });
      
      if (data.success) {
        toast.success('PIN berhasil diubah');
        setPinData({ currentPin: '', newPin: '', confirmPin: '' });
      } else {
        toast.error(data.message || 'Gagal mengubah PIN');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal mengubah PIN');
    } finally {
      setLoading(false);
    }
  };

  const handleBackup = () => {
    toast.success('Fitur backup akan segera hadir');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Pengaturan</h1>
        <p className="text-slate-500 dark:text-slate-400">Sesuaikan preferensi aplikasi Anda</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Security Settings */}
          <Card>
            <CardHeader 
              title={
                <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                  <FaShieldAlt className="text-indigo-500" />
                  Keamanan & PIN
                </div>
              }
            />
            
            <form onSubmit={handlePinChange} className="space-y-4 max-w-md">
              <Input 
                label="PIN Saat Ini" 
                type="password"
                maxLength={8}
                placeholder="••••••"
                value={pinData.currentPin}
                onChange={(e) => setPinData({...pinData, currentPin: e.target.value})}
                required
              />
              <Input 
                label="PIN Baru" 
                type="password"
                maxLength={8}
                placeholder="••••••"
                value={pinData.newPin}
                onChange={(e) => setPinData({...pinData, newPin: e.target.value})}
                required
              />
              <Input 
                label="Konfirmasi PIN Baru" 
                type="password"
                maxLength={8}
                placeholder="••••••"
                value={pinData.confirmPin}
                onChange={(e) => setPinData({...pinData, confirmPin: e.target.value})}
                required
              />
              
              <div className="pt-2">
                <Button type="submit" variant="primary" isLoading={loading} icon={FaLock}>
                  Ubah PIN
                </Button>
              </div>
            </form>
          </Card>

          {/* Data Management */}
          <Card>
            <CardHeader 
              title={
                <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                  <FaDatabase className="text-indigo-500" />
                  Manajemen Data
                </div>
              }
            />
            
            <div className="space-y-4">
              <p className="text-sm text-slate-500">
                Data Anda tersimpan dengan aman di Google Sheets. Anda dapat membuat backup lokal sebagai cadangan.
              </p>
              
              <div className="flex gap-3">
                <Button variant="secondary" onClick={handleBackup}>
                  Download Backup Data
                </Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Appearance Settings */}
          <Card>
            <CardHeader 
              title={
                <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                  <FaPalette className="text-indigo-500" />
                  Tampilan
                </div>
              }
            />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800 dark:text-white">Mode Gelap</p>
                <p className="text-sm text-slate-500">Ganti tema aplikasi</p>
              </div>
              <ThemeToggle />
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="border-red-200 dark:border-red-900/30">
            <h3 className="text-lg font-bold text-red-600 dark:text-red-400 mb-4">Zona Bahaya</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              Keluar dari aplikasi akan menghapus sesi Anda saat ini.
            </p>
            <Button variant="danger" fullWidth onClick={logout}>
              Keluar Aplikasi
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
