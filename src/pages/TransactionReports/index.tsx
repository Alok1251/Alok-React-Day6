import { Download } from 'lucide-react';
import { useVpa } from '../../hooks/useVpa';
import FilterCard from './FilterCard';
import ReportsTable from './ReportsTable';
import { useTransactionReports } from './useTransactionReports';

const TransactionReports = () => {
  const { selectedVpa } = useVpa();
  
  const {
    filter, setFilter,
    monthlyRange, setMonthlyRange,
    customStartDate, setCustomStartDate,
    customEndDate, setCustomEndDate,
    search, setSearch,
    loading,
    downloadLoading,
    error,
    tableData,
    signedUrl,
    fetchReport
  } = useTransactionReports(selectedVpa);

  return (
    <div className='p-6 space-y-6 bg-gray-50 min-h-screen'>
      <h1 className='text-xl font-bold text-gray-800'>Transaction Reports</h1>

      <FilterCard
        filter={filter} setFilter={setFilter}
        monthlyRange={monthlyRange} setMonthlyRange={setMonthlyRange}
        customStartDate={customStartDate} setCustomStartDate={setCustomStartDate}
        customEndDate={customEndDate} setCustomEndDate={setCustomEndDate}
        loading={loading}
        error={error}
        onSubmit={() => fetchReport('both')}
      />

      <ReportsTable
        data={tableData}
        search={search}
        setSearch={setSearch}
        loading={loading}
        downloadLoading={downloadLoading}
        onDownloadVisible={() => fetchReport('excel')}
      />

      {signedUrl && (
        <div className='fixed bottom-6 right-6'>
          <a
            href={signedUrl}
            target='_blank'
            rel='noreferrer'
            className='bg-green-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold hover:scale-105 transition-transform animate-bounce'
          >
            <Download size={20} /> Download Ready
          </a>
        </div>
      )}
    </div>
  );
};

export default TransactionReports;
