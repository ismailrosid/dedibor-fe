import adminApiClient from './adminApiClient';
import type { ApiResponse, DashboardStats } from '../types/admin';

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    const res = await adminApiClient.get<ApiResponse<DashboardStats>>('/dashboard/stats');
    return res.data.data;
  },
};
