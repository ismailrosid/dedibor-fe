import apiClient from './apiClient';
import { ServiceArea, MainRegionCard, ProvinceItem, LocalSeoAreaContent, ApiResponse } from '../types';
import { areasData, mainRegionCards, hierarchicalAreas, localSeoAreas } from '../data/areasData';

export const areasService = {
  /**
   * Mengambil 4-6 wilayah utama untuk Homepage
   */
  async getMainRegions(): Promise<MainRegionCard[]> {
    try {
      const response = await apiClient.get<ApiResponse<MainRegionCard[]> | MainRegionCard[]>('/areas/main');
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if ('data' in response.data && Array.isArray((response.data as ApiResponse<MainRegionCard[]>).data)) {
        return (response.data as ApiResponse<MainRegionCard[]>).data;
      }
      return mainRegionCards;
    } catch {
      return mainRegionCards;
    }
  },

  getInitialMainRegions(): MainRegionCard[] {
    return mainRegionCards;
  },

  /**
   * Mengambil struktur wilayah hierarkis (Provinsi -> Kabupaten/Kota -> Kecamatan -> Desa)
   * untuk halaman khusus /area-layanan
   */
  async getHierarchicalAreas(): Promise<ProvinceItem[]> {
    try {
      const response = await apiClient.get<ApiResponse<ProvinceItem[]> | ProvinceItem[]>('/areas/hierarchy');
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if ('data' in response.data && Array.isArray((response.data as ApiResponse<ProvinceItem[]>).data)) {
        return (response.data as ApiResponse<ProvinceItem[]>).data;
      }
      return hierarchicalAreas;
    } catch {
      return hierarchicalAreas;
    }
  },

  getInitialHierarchicalAreas(): ProvinceItem[] {
    return hierarchicalAreas;
  },

  /**
   * Mengambil konten SEO lokal berdasarkan slug (misal: 'gunung-putri', 'bogor', 'cileungsi', 'jonggol')
   */
  async getLocalSeoAreaBySlug(slug: string): Promise<LocalSeoAreaContent | undefined> {
    try {
      const response = await apiClient.get<ApiResponse<LocalSeoAreaContent> | LocalSeoAreaContent>(`/areas/seo/${slug}`);
      if ('data' in response.data && response.data.data) {
        return (response.data as ApiResponse<LocalSeoAreaContent>).data;
      }
      return response.data as LocalSeoAreaContent;
    } catch {
      return localSeoAreas[slug];
    }
  },

  getInitialLocalSeoAreaBySlug(slug: string): LocalSeoAreaContent | undefined {
    return localSeoAreas[slug];
  },

  getAllLocalSeoSlugs(): string[] {
    return Object.keys(localSeoAreas);
  },

  /**
   * Backward-compatible untuk list umum
   */
  async getAreas(): Promise<ServiceArea[]> {
    try {
      const response = await apiClient.get<ApiResponse<ServiceArea[]> | ServiceArea[]>('/areas');
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if ('data' in response.data && Array.isArray((response.data as ApiResponse<ServiceArea[]>).data)) {
        return (response.data as ApiResponse<ServiceArea[]>).data;
      }
      return areasData;
    } catch {
      return areasData;
    }
  },

  getInitialAreas(): ServiceArea[] {
    return areasData;
  }
};
