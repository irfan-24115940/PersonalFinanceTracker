import { Link } from 'react-router-dom';
import { Card, CardHeader } from '../common/Card';
import { Badge } from '../common/Badge';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDateShort } from '../../utils/formatDate';
import { FaArrowRight, FaArrowDown, FaArrowUp } from 'react-icons/fa';

export const RecentTransactions = ({ transactions = [] }) => {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader 
        title="Transaksi Terbaru" 
        action={
          <Link to="/transactions" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
            Lihat Semua <FaArrowRight className="w-3 h-3" />
          </Link>
        }
        className="mb-4"
      />
      
      <div className="flex-1 overflow-y-auto custom-scrollbar -mx-2 px-2">
        {transactions.length > 0 ? (
          <div className="space-y-3">
            {transactions.map((t, idx) => (
              <div key={t.id || idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors border border-transparent hover:border-surface-100 dark:hover:border-surface-700">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    t.jenis === 'Pemasukan' 
                      ? 'bg-primary-100 text-primary-600 dark:bg-primary-500/20 dark:text-primary-400' 
                      : 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400'
                  }`}>
                    {t.jenis === 'Pemasukan' ? <FaArrowUp className="w-4 h-4" /> : <FaArrowDown className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="font-semibold text-surface-900 dark:text-white text-sm line-clamp-1">{t.nama}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-surface-500">{formatDateShort(t.tanggal)}</span>
                      <span className="text-xs text-surface-300 dark:text-surface-700">•</span>
                      <span className="text-xs font-medium text-surface-500">{t.kategori}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${t.jenis === 'Pemasukan' ? 'text-primary-600 dark:text-primary-400' : 'text-surface-900 dark:text-white'}`}>
                    {t.jenis === 'Pemasukan' ? '+' : '-'}{formatCurrency(t.nominal)}
                  </p>
                  {t.status === 'Pending' && (
                    <Badge variant="warning" className="text-[10px] py-0.5 mt-1">Pending</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-surface-400 text-sm py-8">
            <p>Belum ada transaksi</p>
          </div>
        )}
      </div>
    </Card>
  );
};
