import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { MONTHS, getYearOptions } from '../../utils/formatDate';
import { TRANSACTION_TYPES, SORT_OPTIONS } from '../../utils/constants';
import { FaSearch } from 'react-icons/fa';

export const TransactionFilters = ({ 
  search, setSearch,
  month, setMonth,
  year, setYear,
  jenis, setJenis,
  sort, setSort
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6 p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl border border-surface-200 dark:border-surface-800">
      <div className="lg:col-span-2">
        <Input 
          icon={FaSearch}
          placeholder="Cari transaksi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <Select 
        options={MONTHS}
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      />
      <Select 
        options={getYearOptions().map(y => ({ value: y, label: y }))}
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />
      <Select 
        options={[
          { value: '', label: 'Semua Jenis' },
          ...TRANSACTION_TYPES
        ]}
        value={jenis}
        onChange={(e) => setJenis(e.target.value)}
      />
      <Select 
        options={SORT_OPTIONS}
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      />
    </div>
  );
};
