import { X } from 'lucide-react';
import type { VpaItem } from '../../types/vpa';

/** Reusable labelled field for the profile drawer. */
const Field = ({ label, value }: { label: string; value?: string | null }) => (
  <div className='flex flex-col gap-0.5'>
    <span className='text-[11px] text-gray-400 uppercase tracking-wide'>{label}</span>
    <span className='text-[13px] text-gray-800 font-medium break-all'>{value || '—'}</span>
  </div>
);

interface ProfileModalProps {
  vpa: VpaItem | null;
  onClose: () => void;
}

const ProfileModal = ({ vpa, onClose }: ProfileModalProps) => (
  <div
    className='fixed inset-0 z-50 flex items-center justify-center bg-black/30'
    onClick={onClose}
  >
    <div
      className='w-96 max-h-[85vh] bg-white rounded-xl shadow-xl flex flex-col overflow-hidden'
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className='flex items-center justify-between px-5 py-4 border-b border-gray-100'>
        <span className='font-semibold text-[15px]'>View Profile Details</span>
        <button onClick={onClose} className='text-[#1565C0] hover:text-[#193b63]'>
          <X size={18} />
        </button>
      </div>

      {vpa ? (
        <div className='p-5 flex flex-col gap-5 overflow-y-auto'>
          {/* Avatar */}
          <div className='flex items-center gap-3'>
            <div className='w-12 h-12 rounded-full bg-[#1565C0] flex items-center justify-center text-white text-[18px] font-bold shrink-0'>
              {vpa.merchant_name?.charAt(0).toUpperCase() ?? '?'}
            </div>
            <div>
              <p className='text-[15px] font-bold text-gray-900'>{vpa.merchant_name}</p>
              <p className='text-[12px] text-gray-400'>{vpa.merchant_id}</p>
            </div>
          </div>

          <hr className='border-gray-100' />

          {/* Basic Info */}
          <div className='grid grid-cols-1 gap-4'>
            <Field label='VPA ID' value={vpa.vpa_id} />
            <Field label='Mobile' value={vpa.merchant_mobile} />
            <Field label='Email' value={vpa.merchant_email} />
            <Field label='Terminal ID' value={vpa.terminal_id} />
            <Field label='Store ID' value={vpa.store_id} />
            <Field label='Serial Number' value={vpa.serial_number} />
          </div>

          <hr className='border-gray-100' />

          {/* Location */}
          <div className='grid grid-cols-1 gap-4'>
            <Field label='Address' value={vpa.merchant_delivery_address} />
            <Field label='City' value={vpa.city} />
            <Field label='State' value={vpa.state} />
            <Field label='Pincode' value={vpa.merchant_delivery_pincode} />
            <Field label='Branch' value={vpa.branch} />
            <Field label='Region' value={vpa.region} />
            <Field label='Zone' value={vpa.zo} />
            <Field label='HO' value={vpa.ho} />
          </div>

          <hr className='border-gray-100' />

          {/* Account & Device */}
          <div className='grid grid-cols-1 gap-4'>
            <Field label='Account No' value={vpa.merchant_account_no} />
            <Field label='Account Type' value={vpa.account_type} />
            <Field label='IFSC' value={vpa.ifsc} />
            <Field label='Settlement Type' value={vpa.settlement_type} />
            <Field label='Device Status' value={vpa.device_status} />
            <Field label='Mapping Status' value={vpa.mapping_status} />
            <Field label='Network Type' value={vpa.network_type} />
            <Field label='SIM No' value={vpa.sim_no} />
            <Field label='Channel' value={vpa.channel} />
            <Field label='QR Type' value={vpa.qr_type} />
          </div>
        </div>
      ) : (
        <div className='flex-1 flex items-center justify-center text-gray-400 text-[13px]'>
          No VPA selected
        </div>
      )}
    </div>
  </div>
);

export default ProfileModal;
