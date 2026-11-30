import adminApiClient from './adminApiClient';
import type { ApiResponse, MediaFile } from '../types/admin';

export const mediaService = {
  async upload(file: File, altText?: string, onProgress?: (pct: number) => void): Promise<MediaFile> {
    const form = new FormData();
    form.append('file', file);
    if (altText) form.append('alt_text', altText);

    const res = await adminApiClient.post<ApiResponse<MediaFile>>('/media/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (evt) => {
        if (onProgress && evt.total) {
          onProgress(Math.round((evt.loaded * 100) / evt.total));
        }
      },
    });
    return res.data.data;
  },

  async delete(id: number): Promise<void> {
    await adminApiClient.delete(`/media/${id}`);
  },
};
