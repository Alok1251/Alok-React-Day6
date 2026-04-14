import { Loader2 } from 'lucide-react';

interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  loading: boolean;
}

/**
 * A single stat display card used on the Home/Dashboard page.
 */
const StatsCard = ({ icon, label, value, loading }: StatsCardProps) => (
  <div className='flex-1 bg-gray-50 border border-gray-200 rounded p-3 flex items-center justify-between'>
    <div className='flex items-center gap-2'>
      <div className='w-8 h-8 rounded bg-blue-50 flex items-center justify-center shrink-0'>
        {icon}
      </div>
      <span className='text-[13px] text-gray-500'>{label}</span>
    </div>
    {loading ? (
      <Loader2 size={16} className='animate-spin text-gray-400' />
    ) : (
      <span className='text-[17px] font-bold text-gray-900'>{value}</span>
    )}
  </div>
);

export default StatsCard;
