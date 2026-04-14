import { Filter, Loader2 } from 'lucide-react';
import type { FilterType, MonthlyRange } from './useTransactionReports';

interface FilterCardProps {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  monthlyRange: MonthlyRange;
  setMonthlyRange: (r: MonthlyRange) => void;
  customStartDate: string;
  setCustomStartDate: (d: string) => void;
  customEndDate: string;
  setCustomEndDate: (d: string) => void;
  loading: boolean;
  error: string;
  onSubmit: () => void;
}

const FilterCard = ({
  filter, setFilter,
  monthlyRange, setMonthlyRange,
  customStartDate, setCustomStartDate,
  customEndDate, setCustomEndDate,
  loading,
  error,
  onSubmit,
}: FilterCardProps) => (
  <div className='bg-white p-6 rounded-xl border border-gray-200 shadow-sm'>
    <div className='flex items-center gap-2 mb-4 text-gray-500 text-sm font-semibold uppercase tracking-wider'>
      <Filter size={16} /> Select a Report Filter
    </div>

    <div className='flex flex-wrap items-end gap-6'>
      <div className='flex gap-4'>
        {([['today', 'Today'], ['monthly', 'Monthly'], ['custom', 'Custom Range']] as [FilterType, string][]).map(([val, label]) => (
          <label key={val} className='flex items-center gap-2 cursor-pointer text-sm font-medium'>
            <input
              type='radio'
              checked={filter === val}
              onChange={() => setFilter(val)}
              className='w-4 h-4 text-blue-600'
            />
            {label}
          </label>
        ))}
      </div>

      <div className='flex items-center gap-4 flex-1 border-l pl-6 border-gray-100'>
        {filter === 'monthly' && (
          <select
            value={monthlyRange}
            onChange={(e) => setMonthlyRange(e.target.value as MonthlyRange)}
            className='border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
          >
            <option value='3'>Last 3 Month Report</option>
            <option value='6'>Last 6 Month Report</option>
            <option value='12'>Last 12 Month Report</option>
          </select>
        )}

        {filter === 'custom' && (
          <div className='flex items-center gap-2'>
            <input
              type='date'
              value={customStartDate}
              onChange={(e) => setCustomStartDate(e.target.value)}
              className='border rounded-lg px-2 py-1.5 text-sm'
            />
            <span className='text-gray-400'>to</span>
            <input
              type='date'
              value={customEndDate}
              onChange={(e) => setCustomEndDate(e.target.value)}
              className='border rounded-lg px-2 py-1.5 text-sm'
            />
          </div>
        )}

        <button
          onClick={onSubmit}
          disabled={loading}
          className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all disabled:opacity-50'
        >
          {loading ? <Loader2 className='animate-spin' size={18} /> : 'Submit'}
        </button>
      </div>
    </div>
    {error && (
      <p className='mt-4 text-red-500 text-xs font-medium bg-red-50 p-2 rounded'>{error}</p>
    )}
  </div>
);

export default FilterCard;
