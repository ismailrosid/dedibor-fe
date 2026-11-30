import apiClient from './apiClient';
import { TestimonialItem, ApiResponse } from '../types';
import { testimonialsData } from '../data/testimonialsData';

export const testimonialsService = {
  async getTestimonials(): Promise<TestimonialItem[]> {
    try {
      const response = await apiClient.get<ApiResponse<TestimonialItem[]> | TestimonialItem[]>('/testimonials');
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if ('data' in response.data && Array.isArray((response.data as ApiResponse<TestimonialItem[]>).data)) {
        return (response.data as ApiResponse<TestimonialItem[]>).data;
      }
      return testimonialsData;
    } catch {
      return testimonialsData;
    }
  },

  getInitialTestimonials(): TestimonialItem[] {
    return testimonialsData;
  }
};
