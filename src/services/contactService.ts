import apiClient from './apiClient';
import { ContactInquiryPayload, EstimatorPayload, ApiResponse } from '../types';

export const contactService = {
  /**
   * Mengirim form konsultasi ke backend
   * Jika backend siap -> kirim POST /inquiries
   */
  async submitInquiry(payload: ContactInquiryPayload): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiClient.post<ApiResponse<unknown>>('/inquiries', payload);
      return {
        success: true,
        message: response.data.message || 'Pesan Anda telah berhasil dikirim ke server!'
      };
    } catch {
      // Mock success agar alur tetap mulus saat backend belum aktif
      return {
        success: true,
        message: 'Draft pesan Anda siap diteruskan ke WhatsApp teknisi DEDI BOR.'
      };
    }
  },

  /**
   * Mengirim kalkulasi estimasi ke backend (logging / leads capture)
   */
  async submitEstimator(payload: EstimatorPayload): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiClient.post<ApiResponse<unknown>>('/estimator-leads', payload);
      return {
        success: true,
        message: response.data.message || 'Data estimasi berhasil dicatat.'
      };
    } catch {
      return {
        success: true,
        message: 'Rincian estimasi siap dikirim ke WhatsApp.'
      };
    }
  }
};
