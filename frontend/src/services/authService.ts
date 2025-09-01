import axios from 'axios';
import { User, APIResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ml-platform-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  async login(email: string, password: string): Promise<APIResponse<{ user: User; token: string }>> {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user, access_token } = response.data;
      
      // Store token
      localStorage.setItem('ml-platform-token', access_token);
      
      return {
        success: true,
        data: { user, token: access_token }
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Login failed'
      };
    }
  },

  async register(username: string, email: string, password: string): Promise<APIResponse<{ user: User; token: string }>> {
    try {
      const response = await api.post('/auth/register', { username, email, password });
      const { user, access_token } = response.data;
      
      // Store token
      localStorage.setItem('ml-platform-token', access_token);
      
      return {
        success: true,
        data: { user, token: access_token }
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Registration failed'
      };
    }
  },

  async getCurrentUser(): Promise<APIResponse<User>> {
    try {
      const response = await api.get('/auth/me');
      return {
        success: true,
        data: response.data
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get user'
      };
    }
  },

  async logout(): Promise<void> {
    localStorage.removeItem('ml-platform-token');
    localStorage.removeItem('ml-platform-user');
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('ml-platform-token');
  }
};
