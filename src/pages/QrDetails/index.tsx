import { useEffect, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { useVpa } from '../../hooks/useVpa';
import apiClient from '../../services/apiClient';

interface QrBase64Response {
  base64Image: string;
}

const QrDetails = () => {
  const { selectedVpa } = useVpa();

  const [qrImage, setQrImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buildQrString = (vpa: string, name: string) => {
    return `upi://pay?pa=${encodeURIComponent(vpa)}&pn=${encodeURIComponent(name)}&cu=INR`;
  };

  const convertToBase64 = async (qrString: string) => {
    const { data } = await apiClient.post<QrBase64Response>(
      '/merchant/qr_convert_to_base64',
      { qrString },
    );
    return data.base64Image;
  };

  useEffect(() => {
    if (!selectedVpa?.vpa_id) return;

    const generateQr = async () => {
      try {
        setLoading(true);
        setError('');
        setQrImage(null);

        const qrString = buildQrString(
          selectedVpa.vpa_id,
          selectedVpa.merchant_name || 'Merchant',
        );

        const img = await convertToBase64(qrString);
        setQrImage(img);
      } catch {
        setError('Failed to generate QR');
      } finally {
        setLoading(false);
      }
    };

    generateQr();
  }, [selectedVpa]);

  const handleDownload = () => {
    if (!qrImage) return;
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${qrImage}`;
    link.download = `QR_${selectedVpa?.vpa_id ?? 'download'}.png`;
    link.click();
  };

  return (
    <div>
      <h1 className='text-[16px] font-bold text-gray-900 mb-3'>QR Code</h1>

      <div className='bg-white border border-gray-200 rounded p-6 text-center'>
        {loading && (
          <div className='flex flex-col items-center gap-2 py-10'>
            <Loader2 size={28} className='animate-spin text-[#1565C0]' />
            <p className='text-gray-500 text-[13px]'>Generating QR...</p>
          </div>
        )}

        {error && <p className='text-red-600 text-[13px]'>{error}</p>}

        {!loading && qrImage && (
          <div className='flex flex-col items-center gap-4'>
            <img
              src={`data:image/png;base64,${qrImage}`}
              alt='QR Code'
              className='max-w-75 w-full rounded-md'
            />
            <button
              onClick={handleDownload}
              className='flex items-center gap-2 bg-[#1565C0] hover:bg-[#1251a3] text-white text-[14px] px-5 py-2 rounded'
            >
              <Download size={14} />
              Download
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QrDetails;
