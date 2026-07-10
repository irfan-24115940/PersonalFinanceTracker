import { Link, useLocation } from 'react-router-dom';
import { Drawer } from '../common/Drawer';
import { 
  FaHome, FaExchangeAlt, FaTags, FaPiggyBank, 
  FaBullseye, FaHandshake, FaChartBar, FaCalendarAlt, 
  FaFileAlt, FaCog
} from 'react-icons/fa';

export const MobileNav = ({ isOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: FaHome },
    { name: 'Transaksi', path: '/transactions', icon: FaExchangeAlt },
    { name: 'Kategori', path: '/categories', icon: FaTags },
    { name: 'Budget Bulanan', path: '/budget', icon: FaPiggyBank },
    { name: 'Target Tabungan', path: '/savings', icon: FaBullseye },
    { name: 'Hutang & Piutang', path: '/debts', icon: FaHandshake },
    { name: 'Analytics', path: '/analytics', icon: FaChartBar },
    { name: 'Kalender', path: '/calendar', icon: FaCalendarAlt },
    { name: 'Laporan', path: '/reports', icon: FaFileAlt },
    { name: 'Pengaturan', path: '/settings', icon: FaCog },
  ];

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Menu Utama" position="left">
      <div className="flex flex-col gap-1">
        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Menu Utama
        </div>
        {menuItems.slice(0, 6).map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              location.pathname === item.path
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        ))}
        
        <div className="px-3 mt-6 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Laporan & Lainnya
        </div>
        {menuItems.slice(6).map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              location.pathname === item.path
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
    </Drawer>
  );
};
