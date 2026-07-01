// Frontend API client template

export const apiClientTemplate = () => `import axios from 'axios';
import { showNetworkError } from '../utils/alerts';

/**
 * Pre-configured Axios instance.
 * - Dynamic baseURL from environment
 * - Automatic cookie credential handling
 * - 401 interceptor for global sign-out
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// ─── Request Interceptor ────────────────────────────────────
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth headers or logging here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ─── Response Interceptor ───────────────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Network error (no response from server)
    if (!error.response) {
      showNetworkError();
      return Promise.reject(error);
    }

    const { status } = error.response;

    // 401 Unauthorized — session expired or invalid token
    if (status === 401) {
      // Clear any local auth state
      window.dispatchEvent(new CustomEvent('auth:signout'));

      // Redirect to login if not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
`;
