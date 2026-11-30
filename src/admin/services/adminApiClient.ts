import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const RAW_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
const ROOT_URL = RAW_URL.replace(/\/api(\/v1)?\/?$/, '');

export const adminApiClient = axios.create({
  baseURL: `${ROOT_URL}/api/v1/admin`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
});

// Request interceptor — attach Bearer token
adminApiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle 401
adminApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAuth();
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default adminApiClient;
