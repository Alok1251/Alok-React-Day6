export interface VpaItem {
  vpa_id: string;
  merchant_id: string;
  merchant_name: string;
  merchant_mobile: string;
  merchant_email: string | null;
  merchant_account_no: string;
  merchant_delivery_address: string;
  merchant_delivery_pincode: string;
  qr_type: string;
  qr_string: string | null;
  account_type: string;
  city: string;
  state: string;
  branch: string | null;
  ifsc: string;
  terminal_id: string;
  store_id: string;
  device_status: string | null;
  device_delivery_status: string | null;
  device_delivery_date: string | null;
  mapping_status: string | null;
  merchant_status: string | null;
  upi_status: boolean;
  settlement_type: string | null;
  aggregator_code: string;
  channel: string;
  mcc: string;
  mcc_name: string | null;
  is_verified: string;
  onboarding_type: string;
  merchant_genre: string;
  gst_in: string | null;
  serial_number: string | null;
  sim_no: string | null;
  network_type: string | null;
  region: string | null;
  zo: string | null;
  ho: string | null;
  user_name: string | null;
  created_by: string | null;
  approved_by: string | null;
  awb_no: string | null;
  courier_type: string | null;
  created_date: string;
  updated_date: string | null;
}

export interface FetchByIdResponse {
  data: VpaItem[];
  message: string;
  status: number;
}
