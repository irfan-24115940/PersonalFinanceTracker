import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { FaPiggyBank, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

export const Login = () => {
  const { login } = useAuth();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPin, setShowPin] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pin) {
      setError('PIN tidak boleh kosong');
      return;
    }

    setLoading(true);
    setError('');

    const result = await login(pin);
    if (!result.success) {
      setError(result.message || 'PIN yang Anda masukkan salah');
      setPin('');
    }
    
    setLoading(false);
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-lg mb-4">
          <FaPiggyBank className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">FinTracker</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Masuk untuk mengelola keuangan Anda</p>
      </div>

      <Card className="shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="form-label text-center">Masukkan PIN Akses</label>
            <div className="relative mt-2">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <FaLock className="w-5 h-5" />
              </div>
              <input
                type={showPin ? "text" : "password"}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError('');
                }}
                className={`w-full bg-slate-50 dark:bg-slate-900 border-2 rounded-xl py-3 pl-12 pr-12 text-center text-xl tracking-widest font-bold focus:outline-none transition-all ${
                  error 
                    ? 'border-red-500 focus:border-red-500 text-red-500' 
                    : 'border-slate-200 dark:border-slate-700 focus:border-indigo-500 text-slate-700 dark:text-white'
                }`}
                placeholder="••••••"
                maxLength={8}
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPin ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
              </button>
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-2 text-center font-medium animate-shake">
                {error}
              </p>
            )}
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            size="lg"
            isLoading={loading}
          >
            Masuk Aplikasi
          </Button>
          
          <p className="text-xs text-center text-slate-500 dark:text-slate-400">
            Aplikasi manajemen keuangan pribadi yang aman dan terpercaya
          </p>
        </form>
      </Card>
    </div>
  );
};
