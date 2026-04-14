import { useMemo, useState } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Search, Download, Loader2 } from 'lucide-react';
import type { TransactionRow } from './useTransactionReports';

const ROWS_OPTIONS = [10, 20, 50];

interface ReportsTableProps {
  data: TransactionRow[];
  search: string;
  setSearch: (s: string) => void;
  loading: boolean;
  downloadLoading: boolean;
  onDownloadVisible: () => void;
}

const ReportsTable = ({
  data: tableData,
  search, setSearch,
  loading,
  downloadLoading,
  onDownloadVisible
}: ReportsTableProps) => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortCol, setSortCol] = useState<keyof TransactionRow | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc' | null>(null);

  const processedData = useMemo(() => {
    let data = [...tableData];
    if (search) {
      const s = search.toLowerCase();
      data = data.filter((r) =>
        r.Transaction_Id.toLowerCase().includes(s) || r.Account_Number.includes(s)
      );
    }
    if (sortCol && sortDir) {
      data.sort((a, b) => {
        const v1 = a[sortCol] ?? '';
        const v2 = b[sortCol] ?? '';
        return sortDir === 'asc' ? (v1 > v2 ? 1 : -1) : v1 < v2 ? 1 : -1;
      });
    }
    return data;
  }, [tableData, search, sortCol, sortDir]);

  const totalPages = Math.ceil(processedData.length / rowsPerPage) || 1;
  const pageData = processedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const getPageNumbers = () => {
    const pages: (number | '...')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className='bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden'>
      <div className='p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50'>
        <div className='relative w-64'>
          <Search className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' size={16} />
          <input
            placeholder='Search transactions...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-500'
          />
        </div>

        <button
          onClick={onDownloadVisible}
          disabled={downloadLoading || tableData.length === 0}
          className='flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 disabled:opacity-50'
        >
          {downloadLoading ? <Loader2 className='animate-spin' size={16} /> : <Download size={16} />}
          Download All
        </button>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full text-sm text-left'>
          <thead className='bg-gray-50 text-gray-600 border-b border-gray-100'>
            <tr>
              <th className='px-6 py-4 font-semibold w-16 text-center'>S.No</th>
              {([
                ['Transaction_Id', 'Transaction ID'],
                ['Transaction_Amount', 'Amount'],
                ['Date_&_Time', 'Date'],
              ] as [keyof TransactionRow, string][]).map(([k, label]) => (
                <th
                  key={k}
                  className='px-6 py-4 font-semibold cursor-pointer hover:text-blue-600'
                  onClick={() => {
                    setSortDir(sortCol === k && sortDir === 'asc' ? 'desc' : 'asc');
                    setSortCol(k);
                  }}
                >
                  <div className='flex items-center gap-1'>{label} <ArrowUpDown size={12} /></div>
                </th>
              ))}
              <th className='px-6 py-4 font-semibold'>Status</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-50'>
            {pageData.map((tx, idx) => (
              <tr key={tx.Transaction_Id} className='hover:bg-blue-50/30 transition-colors'>
                <td className='px-6 py-4 text-center text-gray-400'>{(page - 1) * rowsPerPage + idx + 1}</td>
                <td className='px-6 py-4 font-mono text-xs text-gray-600'>{tx.Transaction_Id}</td>
                <td className='px-6 py-4 font-bold text-gray-900'>₹{tx.Transaction_Amount.toLocaleString()}</td>
                <td className='px-6 py-4 text-gray-500'>{tx['Date_&_Time']}</td>
                <td className='px-6 py-4'>
                  <span className='bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider'>
                    Received
                  </span>
                </td>
              </tr>
            ))}
            {!loading && pageData.length === 0 && (
              <tr>
                <td colSpan={5} className='py-20 text-center text-gray-400 italic'>
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className='p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between'>
        <div className='flex items-center gap-4 text-xs text-gray-500 font-medium'>
          <span>
            Row per page
            <select
              value={rowsPerPage}
              onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(1); }}
              className='ml-2 border rounded p-1'
            >
              {ROWS_OPTIONS.map((o) => (<option key={o} value={o}>{o}</option>))}
            </select>
          </span>
          <span className='flex items-center gap-1'>
            Go to
            <input
              type='number' min={1} max={totalPages} defaultValue={page} key={page}
              onBlur={(e) => { const val = Number(e.target.value); if (val >= 1 && val <= totalPages) setPage(val); }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const val = Number((e.target as HTMLInputElement).value);
                  if (val >= 1 && val <= totalPages) setPage(val);
                }
              }}
              className='ml-1 border rounded p-1 w-12 text-center'
            />
          </span>
        </div>
        <div className='flex items-center gap-1'>
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className='p-1.5 rounded hover:bg-gray-200 disabled:opacity-20'>
            <ChevronLeft size={16} />
          </button>
          {getPageNumbers().map((p, i) =>
            p === '...' ? (
              <span key={`ellipsis-${i}`} className='px-1 text-gray-400 text-sm'>...</span>
            ) : (
              <button
                key={p} onClick={() => setPage(p as number)}
                className={`w-8 h-8 rounded text-sm font-medium transition-colors ${page === p ? 'bg-blue-600 text-white' : 'hover:bg-gray-200 text-gray-600'}`}
              >
                {p}
              </button>
            )
          )}
          <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className='p-1.5 rounded hover:bg-gray-200 disabled:opacity-20'>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportsTable;
