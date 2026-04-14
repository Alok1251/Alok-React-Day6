import type { VpaItem } from '../../types/vpa';

interface VpaSelectModalProps {
  vpaList: VpaItem[];
  pendingVpa: VpaItem | null;
  onSelect: (vpa: VpaItem) => void;
  onProceed: () => void;
  onClose: () => void;
}

const VpaSelectModal = ({
  vpaList,
  pendingVpa,
  onSelect,
  onProceed,
  onClose,
}: VpaSelectModalProps) => (
  <div className='fixed inset-0 bg-black/30 flex items-center justify-center z-50'>
    <div className='bg-white rounded shadow-lg w-90 px-7 py-6'>
      <h2 className='text-[16px] font-bold text-gray-900 mb-0.5'>Select VPA</h2>
      <p className='text-[13.5px] text-gray-500 mb-5'>Select a VPA to Proceed</p>

      <div className='flex flex-col gap-3.5 mb-6'>
        {vpaList.map((vpa) => (
          <label key={vpa.vpa_id} className='flex items-center gap-3 cursor-pointer'>
            <input
              type='radio'
              name='vpa-select'
              value={vpa.vpa_id}
              checked={pendingVpa?.vpa_id === vpa.vpa_id}
              onChange={() => onSelect(vpa)}
              className='accent-[#1565C0] w-3.5 h-3.5 shrink-0'
            />
            <span className='text-[14px] text-gray-700'>{vpa.vpa_id}</span>
          </label>
        ))}
      </div>

      <div className='flex justify-end gap-2'>
        <button
          onClick={onClose}
          className='text-[14px] text-gray-600 px-4 py-1.5 rounded hover:bg-gray-50'
        >
          Cancel
        </button>
        <button
          onClick={onProceed}
          disabled={!pendingVpa}
          className='text-[14px] bg-[#1565C0] hover:bg-[#1251a3] disabled:opacity-50 text-white px-4 py-1.5 rounded transition-colors'
        >
          Proceed
        </button>
      </div>
    </div>
  </div>
);

export default VpaSelectModal;
