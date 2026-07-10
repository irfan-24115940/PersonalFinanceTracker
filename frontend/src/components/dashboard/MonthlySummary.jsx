import { Card } from '../common/Card';
import { FaLightbulb } from 'react-icons/fa';

export const MonthlySummary = ({ insight }) => {
  return (
    <Card className="bg-gradient-to-r from-primary-600 to-primary-700 text-white border-none shadow-xl relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
      <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-white opacity-10 rounded-full blur-xl"></div>
      
      <div className="relative z-10 flex items-start gap-4">
        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm shrink-0">
          <FaLightbulb className="w-6 h-6 text-yellow-300" />
        </div>
        <div>
          <h3 className="text-lg font-bold mb-1">Ringkasan Bulan Ini</h3>
          <p className="text-primary-50 text-sm leading-relaxed">
            {insight || "Belum ada cukup data untuk menghasilkan ringkasan bulan ini. Terus catat transaksi Anda!"}
          </p>
        </div>
      </div>
    </Card>
  );
};
