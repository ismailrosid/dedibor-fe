import apiClient from './apiClient';
import { FaqItem, ApiResponse } from '../types';
import { faqsData } from '../data/faqsData';

export const faqsService = {
  async getFaqs(): Promise<FaqItem[]> {
    try {
      const response = await apiClient.get<ApiResponse<FaqItem[]> | FaqItem[]>('/faqs');
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if ('data' in response.data && Array.isArray((response.data as ApiResponse<FaqItem[]>).data)) {
        return (response.data as ApiResponse<FaqItem[]>).data;
      }
      return faqsData;
    } catch {
      return faqsData;
    }
  },

  getInitialFaqs(): FaqItem[] {
    return faqsData;
  }
};
