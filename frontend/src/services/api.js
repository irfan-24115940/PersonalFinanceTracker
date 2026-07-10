/**
 * Axios Instance
 * Pre-configured with base URL and JWT interceptors
 */

import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('finance_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle auth errors and global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Determine the error message
    const message = error.response?.data?.message || error.message || 'Terjadi kesalahan jaringan';

    if (error.response?.status === 401) {
      if (!window.location.pathname.includes('/login')) {
        toast.error('Sesi Anda telah berakhir. Silakan login kembali.', { id: 'session-expired' });
        localStorage.removeItem('finance_token');
        window.location.href = '/login';
      }
    } else if (error.response?.status >= 500) {
      toast.error(`Server Error: ${message}`, { id: 'server-error' });
    } else if (error.code === 'ECONNABORTED' || error.message === 'Network Error') {
      toast.error('Koneksi terputus atau timeout. Periksa internet Anda.', { id: 'network-error' });
    } else if (error.response?.status === 404) {
      // For Google Apps script HTML redirect error (which causes 404 in backend)
      if (message.includes('404')) {
        toast.error('Gagal terhubung ke Database. Periksa izin akses Google Apps Script Anda.', { id: 'gas-error', duration: 8000 });
      }
    }

    return Promise.reject(error);
  }
);

export default api;
