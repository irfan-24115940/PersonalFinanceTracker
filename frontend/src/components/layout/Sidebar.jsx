import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, FaExchangeAlt, FaTags, FaPiggyBank, 
  FaBullseye, FaHandshake, FaChartBar, FaCalendarAlt, 
  FaFileAlt, FaCog
} from 'react-icons/fa';
import { cn } from '../../utils/cn';

export const Sidebar = () => {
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

  const SidebarLink = ({ item }) => {
    const isActive = location.pathname === item.path;
    return (
      <Link
        to={item.path}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
          isActive 
            ? "bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400" 
            : "text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800/60 dark:hover:text-surface-200"
        )}
      >
        <item.icon className={cn("w-5 h-5", isActive ? "text-primary-500" : "text-surface-400 group-hover:text-surface-500 dark:group-hover:text-surface-300")} />
        <span>{item.name}</span>
      </Link>
    );
  };

  return (
    <aside className="fixed inset-y-0 left-0 w-64 hidden lg:flex flex-col z-30 bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-800">
      <div className="flex items-center justify-center h-20 border-b border-surface-200 dark:border-surface-800">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
            <FaPiggyBank className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-surface-800 to-surface-600 dark:from-white dark:to-surface-400">
            FinTracker
          </span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4">
        <div className="space-y-1">
          <div className="px-3 mb-2 text-xs font-semibold text-surface-500 uppercase tracking-wider">
            Menu Utama
          </div>
          {menuItems.slice(0, 6).map((item) => (
            <SidebarLink key={item.path} item={item} />
          ))}
          
          <div className="px-3 mt-8 mb-2 text-xs font-semibold text-surface-500 uppercase tracking-wider">
            Laporan & Lainnya
          </div>
          {menuItems.slice(6).map((item) => (
            <SidebarLink key={item.path} item={item} />
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-surface-200 dark:border-surface-800">
        <div className="bg-surface-50 dark:bg-surface-800 rounded-xl p-4 text-center">
          <p className="text-xs text-surface-500 dark:text-surface-400 mb-2">Sync Spreadsheet Aktif</p>
          <div className="flex items-center justify-center gap-2 text-xs text-primary-500 font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Real-time
          </div>
        </div>
      </div>
    </aside>
  );
};
