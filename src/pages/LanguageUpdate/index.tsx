import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useVpa } from '../../hooks/useVpa';
import apiClient from '../../services/apiClient';

const LANGUAGES = ['ENGLISH', 'HINDI', 'TAMIL', 'TELUGU', 'KANNADA', 'MALAYALAM', 'ODIA'];

interface LangUpdateResponse {
  data: object;
  message: string;
  responseCode: string;
  result: string;
  status?: string;
  statusCode?: number;
  statusDesc?: string;
}

const LanguageUpdate = () => {
  const { selectedVpa } = useVpa();

  const [selectedLang, setSelectedLang] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleCancel = () => {
    setSelectedLang('');
    setError('');
  };

  const handleSubmit = async () => {
    if (!selectedVpa?.terminal_id) return setError('No terminal ID found for selected VPA.');
    if (!selectedLang) return setError('Please select a language.');

    setError('');
    setLoading(true);

    try {
      const { data } = await apiClient.post<LangUpdateResponse>(
        '/isu_soundbox/lang/update_language',
        { tid: selectedVpa.terminal_id, update_language: selectedLang },
      );

      if (data.result === 'success') {
        setSuccessMessage(data.message);
        setShowSuccess(true);
        setSelectedLang('');
      } else {
        setError(data.statusDesc || data.message || 'Language update failed.');
      }
    } catch {
      setError('Failed to update language. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className='text-[16px] font-bold text-gray-900 mb-3'>Language Update</h1>

      <div className='bg-white border border-gray-200 rounded p-6'>
        <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
          {/* VPA ID */}
          <div className='flex flex-col gap-1'>
            <label className='text-[12px] text-gray-500'>VPA ID</label>
            <input
              readOnly
              value={selectedVpa?.vpa_id ?? ''}
              className='border border-gray-200 rounded px-3 py-2 text-[13px] text-gray-700 bg-gray-50 outline-none'
            />
          </div>

          {/* Device Serial Number */}
          <div className='flex flex-col gap-1'>
            <label className='text-[12px] text-gray-500'>Device Serial Number</label>
            <input
              readOnly
              value={selectedVpa?.serial_number ?? ''}
              className='border border-gray-200 rounded px-3 py-2 text-[13px] text-gray-700 bg-gray-50 outline-none'
            />
          </div>

          {/* Current Language */}
          <div className='flex flex-col gap-1'>
            <label className='text-[12px] text-gray-500'>Current Language</label>
            <input
              readOnly
              value={''}
              placeholder='—'
              className='border border-gray-200 rounded px-3 py-2 text-[13px] text-gray-700 bg-gray-50 outline-none'
            />
          </div>

          {/* Language Update */}
          <div className='flex flex-col gap-1'>
            <label className='text-[12px] text-gray-500'>Language Update</label>
            <select
              value={selectedLang}
              onChange={(e) => { setSelectedLang(e.target.value); setError(''); }}
              className='border border-gray-200 rounded px-3 py-2 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-400 cursor-pointer'
            >
              <option value=''>Select Language Update</option>
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang.charAt(0) + lang.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className='mt-4 text-[12px] text-red-600 bg-red-50 border border-red-100 rounded px-3 py-2'>
            {error}
          </p>
        )}

        <div className='flex justify-end gap-3 mt-6'>
          <button
            onClick={handleCancel}
            disabled={loading}
            className='text-[13px] text-gray-600 px-5 py-1.5 rounded hover:bg-gray-50 border border-gray-200 transition-colors'
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || !selectedLang || !selectedVpa?.terminal_id}
            className='flex items-center gap-2 bg-[#1565C0] hover:bg-[#1251a3] disabled:opacity-50 text-white text-[13px] font-medium px-5 py-1.5 rounded transition-colors'
          >
            {loading && <Loader2 size={14} className='animate-spin' />}
            Update
          </button>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className='fixed inset-0 bg-black/30 flex items-center justify-center z-50'>
          <div className='bg-white rounded-xl shadow-xl px-10 py-8 flex flex-col items-center gap-4 max-w-xs w-full mx-4'>
            <CheckCircle2 size={56} className='text-green-500' />
            <p className='text-[15px] font-semibold text-gray-800 text-center'>
              {successMessage}
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className='mt-1 bg-[#1565C0] hover:bg-[#1251a3] text-white text-[13px] font-medium px-6 py-2 rounded transition-colors'
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageUpdate;
