import { useEffect, useMemo, useRef, useState } from 'react';
import reportClient from '../../services/reportClient';
import type { VpaItem } from '../../types/vpa';

export type FilterType = 'today' | 'monthly' | 'custom';
export type MonthlyRange = '3' | '6' | '12';

export interface TransactionRow {
  Account_Number: string;
  VPA_ID: string;
  'Date_&_Time': string;
  Transaction_Amount: number;
  Transaction_Id: string;
  Status?: string;
}

interface ApiResponse {
  statusCode: number;
  status: string;
  statusDescription?: string;
  query_id?: string;
  data?: TransactionRow[];
}

interface ReportStatusResponse {
  statusCode: number;
  status: string;
  statusDescription?: string;
  data?: {
    status: string;
    signed_url: string;
  };
}

export const useTransactionReports = (selectedVpa: VpaItem | null) => {
  const [filter, setFilter] = useState<FilterType>('today');
  const [monthlyRange, setMonthlyRange] = useState<MonthlyRange>('3');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [search, setSearch] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [error, setError] = useState('');
  const [tableData, setTableData] = useState<TransactionRow[]>([]);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);

  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const formatDate = (date: Date) => {
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
  };

  const selectedRange = useMemo(() => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (filter === 'today') {
      return { start: formatDate(yesterday), end: formatDate(yesterday) };
    }

    const end = new Date(yesterday);
    const start = new Date(yesterday);

    if (filter === 'monthly') {
      start.setMonth(start.getMonth() - Number(monthlyRange));
    } else if (filter === 'custom') {
      if (!customStartDate || !customEndDate) return { start: '', end: '' };
      const [sY, sM, sD] = customStartDate.split('-');
      const [eY, eM, eD] = customEndDate.split('-');
      return { start: `${sD}/${sM}/${sY}`, end: `${eD}/${eM}/${eY}` };
    }

    return { start: formatDate(start), end: formatDate(end) };
  }, [filter, monthlyRange, customStartDate, customEndDate]);

  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  const checkReportStatus = async (queryId: string) => {
    try {
      const { data } = await reportClient.get<ReportStatusResponse>(`/get_report_status/${queryId}`);
      if (data.statusCode === 0 && data.data?.status === 'READY') {
        stopPolling();
        setSignedUrl(data.data.signed_url);
        setDownloadLoading(false);
      } else if (data.status === 'FAILED' || data.data?.status === 'FAILED') {
        throw new Error(data.statusDescription || 'Report generation failed');
      }
    } catch (err) {
      stopPolling();
      setError(err instanceof Error ? err.message : 'Error checking report status');
      setDownloadLoading(false);
    }
  };

  const fetchReport = async (mode: 'both' | 'excel') => {
    if (!selectedVpa?.vpa_id) return setError('No VPA selected');

    setError('');
    setSignedUrl(null);
    if (mode === 'both') {
      setLoading(true);
    } else {
      setDownloadLoading(true);
    }

    try {
      const payload = {
        startDate: selectedRange.start,
        endDate: selectedRange.end,
        vpa_id: selectedVpa.vpa_id,
        mode,
      };

      const { data } = await reportClient.post<ApiResponse>('/querysubmit_username', payload);

      if (mode === 'both') {
        setTableData(data.data || []);
        setLoading(false);
      } else {
        if (data.statusCode === 0 && data.query_id) {
          pollRef.current = setInterval(() => checkReportStatus(data.query_id!), 3000);
        } else {
          throw new Error(data.statusDescription || 'Failed to submit report query');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch report');
      setLoading(false);
      setDownloadLoading(false);
    }
  };

  useEffect(() => {
    if (selectedVpa?.vpa_id) fetchReport('both');
    return () => stopPolling();
  }, [selectedVpa?.vpa_id]);

  return {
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
  };
};
