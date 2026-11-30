import apiClient from './apiClient';
import { CompanyProfile, ApiResponse } from '../types';
import { companyData } from '../data/companyData';

export const companyService = {
  /**
   * Mengambil data profil perusahaan
   * Jika backend aktif -> panggil API /company
   * Jika backend belum siap/error -> fallback ke data lokal
   */
  async getProfile(): Promise<CompanyProfile> {
    try {
      const response = await apiClient.get<ApiResponse<CompanyProfile> | CompanyProfile>('/company');
      // Mendukung format { success: true, data: CompanyProfile } maupun langsung CompanyProfile
      if ('data' in response.data && typeof response.data === 'object' && response.data !== null && 'data' in response.data) {
        return (response.data as ApiResponse<CompanyProfile>).data;
      }
      return response.data as CompanyProfile;
    } catch {
      return companyData;
    }
  },

  /**
   * Pengambilan sinkron cepat untuk initial state/SSR
   */
  getInitialProfile(): CompanyProfile {
    return companyData;
  }
};
