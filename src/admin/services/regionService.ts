import adminApiClient from './adminApiClient';
import type { ApiResponse, RegionOption } from '../types/admin';

export const regionService = {
  async getProvinces(): Promise<RegionOption[]> {
    const res = await adminApiClient.get<ApiResponse<RegionOption[]>>('/regions/provinces');
    return res.data.data;
  },

  async getRegencies(provinceId: string): Promise<RegionOption[]> {
    const res = await adminApiClient.get<ApiResponse<RegionOption[]>>(`/regions/regencies/${provinceId}`);
    return res.data.data;
  },

  async getDistricts(regencyId: string): Promise<RegionOption[]> {
    const res = await adminApiClient.get<ApiResponse<RegionOption[]>>(`/regions/districts/${regencyId}`);
    return res.data.data;
  },

  async getVillages(districtId: string): Promise<RegionOption[]> {
    const res = await adminApiClient.get<ApiResponse<RegionOption[]>>(`/regions/villages/${districtId}`);
    return res.data.data;
  },
};
