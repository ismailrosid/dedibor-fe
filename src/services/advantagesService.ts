import apiClient from './apiClient';
import { AdvantageItem, ApiResponse } from '../types';
import { advantagesData } from '../data/advantagesData';

export const advantagesService = {
  async getAdvantages(): Promise<AdvantageItem[]> {
    try {
      const response = await apiClient.get<ApiResponse<AdvantageItem[]> | AdvantageItem[]>('/advantages');
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if ('data' in response.data && Array.isArray((response.data as ApiResponse<AdvantageItem[]>).data)) {
        return (response.data as ApiResponse<AdvantageItem[]>).data;
      }
      return advantagesData;
    } catch {
      return advantagesData;
    }
  },

  getInitialAdvantages(): AdvantageItem[] {
    return advantagesData;
  }
};
