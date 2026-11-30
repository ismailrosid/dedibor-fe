import adminApiClient from './adminApiClient';
import type { LoginCredentials, AdminUser, ApiResponse } from '../types/admin';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: AdminUser; token: string }> {
    const res = await adminApiClient.post<ApiResponse<{ user: AdminUser; token: string }>>('/auth/login', credentials);
    return res.data.data;
  },

  async logout(): Promise<void> {
    await adminApiClient.post('/auth/logout');
  },

  async getProfile(): Promise<AdminUser> {
    const res = await adminApiClient.get<ApiResponse<AdminUser>>('/auth/profile');
    return res.data.data;
  },

  async updateProfile(data: Partial<AdminUser> & { password?: string; password_confirmation?: string }): Promise<AdminUser> {
    const res = await adminApiClient.put<ApiResponse<AdminUser>>('/auth/profile', data);
    return res.data.data;
  },
};
