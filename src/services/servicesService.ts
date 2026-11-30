import apiClient from './apiClient';
import { ServiceItem, ApiResponse } from '../types';
import { servicesData } from '../data/servicesData';

export const servicesService = {
  /**
   * Mengambil semua layanan DEDI BOR
   */
  async getServices(): Promise<ServiceItem[]> {
    try {
      const response = await apiClient.get<ApiResponse<ServiceItem[]> | ServiceItem[]>('/services');
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if ('data' in response.data && Array.isArray((response.data as ApiResponse<ServiceItem[]>).data)) {
        return (response.data as ApiResponse<ServiceItem[]>).data;
      }
      return servicesData;
    } catch {
      return servicesData;
    }
  },

  /**
   * Mengambil detail layanan berdasarkan ID
   */
  async getServiceById(id: string): Promise<ServiceItem | undefined> {
    try {
      const response = await apiClient.get<ApiResponse<ServiceItem> | ServiceItem>(`/services/${id}`);
      if ('data' in response.data && response.data.data) {
        return (response.data as ApiResponse<ServiceItem>).data;
      }
      return response.data as ServiceItem;
    } catch {
      return servicesData.find(s => s.id === id);
    }
  },

  /**
   * Data awal sinkron
   */
  getInitialServices(): ServiceItem[] {
    return servicesData;
  }
};
