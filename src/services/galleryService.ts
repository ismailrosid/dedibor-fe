import apiClient from './apiClient';
import { GalleryItem, ApiResponse, ServiceCategory } from '../types';
import { galleryData } from '../data/galleryData';

interface BackendGalleryImage {
  image_url: string;
  alt_text?: string;
  is_main?: boolean;
}

interface BackendGalleryItem {
  id: number | string;
  title: string;
  category: string;
  category_name: string;
  location?: string | null;
  description?: string | null;
  order?: number;
  is_featured?: boolean;
  images?: BackendGalleryImage[];
}

const CATEGORY_MAP: Record<string, ServiceCategory> = {
  pengeboran: 'drilling',
  drilling: 'drilling',
  pompa: 'pump',
  pump: 'pump',
  instalasi: 'plumbing',
  plumbing: 'plumbing',
  perawatan: 'maintenance',
  maintenance: 'maintenance',
  grounding: 'grounding',
};

function mapBackendGalleryItem(item: BackendGalleryItem): GalleryItem {
  const images = item.images ?? [];
  const sorted = [...images]
    .filter((img) => Boolean(img.image_url))
    .sort((a, b) => Number(Boolean(b.is_main)) - Number(Boolean(a.is_main)));
  const mainImg = sorted[0];

  return {
    id: String(item.id),
    title: item.title,
    category: CATEGORY_MAP[item.category?.toLowerCase()] ?? 'drilling',
    categoryName: item.category_name || item.category,
    location: item.location || 'Bogor, Jawa Barat',
    imageUrl: mainImg?.image_url || '',
    images: sorted.map((img) => ({
      url: img.image_url,
      alt: img.alt_text || item.title,
    })),
    desc: item.description || '',
    order: item.order,
    featured: Boolean(item.is_featured),
  };
}

export const galleryService = {
  /**
   * Mengambil seluruh dokumentasi galeri dari database backend
   */
  async getGallery(): Promise<GalleryItem[]> {
    try {
      const response = await apiClient.get<ApiResponse<BackendGalleryItem[]> | BackendGalleryItem[]>('/public/gallery');
      const rawList = Array.isArray(response.data)
        ? response.data
        : 'data' in response.data && Array.isArray(response.data.data)
        ? response.data.data
        : null;

      if (rawList !== null) {
        return rawList.map(mapBackendGalleryItem);
      }
      return galleryData;
    } catch {
      return galleryData;
    }
  },

  /**
   * Data awal sinkron
   */
  getInitialGallery(): GalleryItem[] {
    return galleryData;
  },
};
