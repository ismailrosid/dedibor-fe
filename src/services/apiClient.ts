import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

/**
 * Konfigurasi Axios Client terpusat
 * Menggunakan environment variable VITE_API_BASE_URL
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Di masa mendatang: tempat menyematkan Authorization token (Bearer <token>)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    // Penanganan error global (misal: logging atau penanganan 401/403/500)
    if (import.meta.env.DEV) {
      console.warn(`[API Client] Endpoint tidak dapat dihubungi (${error.config?.url}):`, error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
