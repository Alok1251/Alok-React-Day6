import { useEffect, useReducer, useState } from 'react';
import { useAuth } from 'react-oidc-context';
import { ArrowLeftRight, Wallet, Pencil } from 'lucide-react';
import { useVpa } from '../../hooks/useVpa';
import apiClient from '../../services/apiClient';
import reportClient from '../../services/reportClient';
import type { FetchByIdResponse, VpaItem } from '../../types/vpa';
import VpaSelectModal from './VpaSelectModal';
import StatsCard from './StatsCard';

interface DashboardStats {
  row_count: number;
  total_amount: number;
}

const formatDate = (date: Date) =>
  `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;

const Home = () => {
  const auth = useAuth();
  const { selectedVpa, setSelectedVpa } = useVpa();

  const [vpaList, setVpaList] = useState<VpaItem[]>([]);
  const [pendingVpa, setPendingVpa] = useState<VpaItem | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [fetchError, setFetchError] = useState('');

  const [{ stats, statsLoading }, dispatchStats] = useReducer(
    (
      _: { stats: DashboardStats | null; statsLoading: boolean },
      action:
        | { type: 'loading' }
        | { type: 'done'; data: DashboardStats }
        | { type: 'error' },
    ) => {
      if (action.type === 'loading') return { stats: null, statsLoading: true };
      if (action.type === 'done') return { stats: action.data, statsLoading: false };
      return { stats: null, statsLoading: false };
    },
    { stats: null, statsLoading: !!selectedVpa },
  );

  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'yesterday'>('today');
  const [showPeriodDropdown, setShowPeriodDropdown] = useState(false);

  const mobileNumber = (auth.user?.profile.preferred_username ?? '') as string;

  const fetchAndShowVpaModal = () => {
    setFetchError('');
    apiClient
      .post<FetchByIdResponse>('/fetch/fetchById', { mobile_number: mobileNumber })
      .then(({ data }) => {
        const items = data?.data ?? [];
        if (items.length > 0) {
          setVpaList(items);
          setPendingVpa(items[0]);
          setShowModal(true);
        }
      })
      .catch(() => setFetchError('Could not fetch VPA list. Please try again.'));
  };

  useEffect(() => {
    if (!mobileNumber || selectedVpa) return;
    apiClient
      .post<FetchByIdResponse>('/fetch/fetchById', { mobile_number: mobileNumber })
      .then(({ data }) => {
        const items = data?.data ?? [];
        if (items.length > 0) {
          setVpaList(items);
          setPendingVpa(items[0]);
          setShowModal(true);
        }
      })
      .catch(() => setFetchError('Could not fetch VPA list. Please try again.'));
  }, [mobileNumber]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!selectedVpa?.vpa_id) return;
    const vpaId = selectedVpa.vpa_id;
    const target = new Date();
    if (selectedPeriod === 'yesterday') target.setDate(target.getDate() - 1);
    const date = formatDate(target);

    dispatchStats({ type: 'loading' });
    reportClient
      .post<DashboardStats>('/querysubmit_username', {
        startDate: date,
        endDate: date,
        vpa_id: vpaId,
        mode: 'both',
      })
      .then(({ data }) => dispatchStats({ type: 'done', data }))
      .catch(() => dispatchStats({ type: 'error' }));
  }, [selectedVpa?.vpa_id, selectedPeriod]);

  const handleProceed = () => {
    if (pendingVpa) {
      setSelectedVpa(pendingVpa);
      setShowModal(false);
    }
  };

  const formatCount = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n));
  const formatAmount = (n: number) =>
    `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  return (
    <>
      <h1 className='text-[16px] font-bold text-gray-900 mb-3'>Dashboard</h1>

      <div className='border border-gray-200 rounded bg-white p-4'>
        {/* VPA ID + period selector row */}
        <div className='flex items-center justify-between mb-4'>
          <p className='text-[14px] text-gray-700'>
            <span className='font-semibold'>VPA ID : </span>
            {selectedVpa ? (
              <span className='inline-flex items-center gap-1.5'>
                <span className='text-[#1565C0]'>{selectedVpa.vpa_id}</span>
                <button
                  onClick={fetchAndShowVpaModal}
                  className='text-[#1A237E] hover:text-[#B22222]'
                  title='Change VPA'
                >
                  <Pencil size={13} />
                </button>
              </span>
            ) : (
              <button onClick={fetchAndShowVpaModal} className='text-[#1565C0] hover:underline'>
                Select VPA
              </button>
            )}
          </p>

          {/* Period dropdown */}
          <div className='relative'>
            <button
              onClick={() => setShowPeriodDropdown((p) => !p)}
              className='flex items-center gap-1 text-[12px] text-gray-600 border border-gray-200 rounded px-2.5 py-1 bg-white hover:bg-gray-50'
            >
              {selectedPeriod === 'today' ? 'Today' : 'Yesterday'}
              <svg className='w-3 h-3 text-gray-400' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
              </svg>
            </button>
            {showPeriodDropdown && (
              <div className='absolute right-0 mt-1 w-32 bg-white border border-gray-200 rounded shadow-md z-10'>
                {(['today', 'yesterday'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => { setSelectedPeriod(period); setShowPeriodDropdown(false); }}
                    className='w-full flex items-center gap-2 px-3 py-2 text-[13px] text-gray-700 hover:bg-gray-50'
                  >
                    <span className={`w-3 h-3 rounded-full border-2 shrink-0 ${selectedPeriod === period ? 'border-[#1565C0] bg-[#1565C0]' : 'border-gray-300'}`} />
                    {period === 'today' ? 'Today' : 'Yesterday'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stats cards */}
        <div className='flex gap-3'>
          <StatsCard
            icon={<ArrowLeftRight size={14} className='text-[#1565C0]' />}
            label='Total No Of Transaction'
            value={stats ? formatCount(stats.row_count) : '—'}
            loading={statsLoading}
          />
          <StatsCard
            icon={<Wallet size={14} className='text-[#1565C0]' />}
            label='Total Amount'
            value={stats ? formatAmount(stats.total_amount) : '—'}
            loading={statsLoading}
          />
        </div>

        {fetchError && <p className='text-[13px] text-red-600 mt-3'>{fetchError}</p>}
      </div>

      {showModal && (
        <VpaSelectModal
          vpaList={vpaList}
          pendingVpa={pendingVpa}
          onSelect={setPendingVpa}
          onProceed={handleProceed}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default Home;
