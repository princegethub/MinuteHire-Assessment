import { apiRequest } from '@/lib/api';
import { User, UserRole } from '@/types/portal';

export interface AuthPayload {
  token?: string;
  user?: User;
  permissions?: string[];
}

export const authService = {
  async login(email: string, password: string) {
    return apiRequest<AuthPayload>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async register(input: {
    name: string;
    email: string;
    password: string;
    role: Extract<UserRole, 'STUDENT' | 'TEACHER'>;
  }) {
    return apiRequest<AuthPayload>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  async getProfile() {
    return apiRequest<{ user: User }>('/api/auth/me');
  },

  async logout() {
    return apiRequest('/api/auth/logout', {
      method: 'POST',
    });
  },
};
