'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/lib/api';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AdminAuthStore {
  user: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAdminAuth = create<AdminAuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        const response = await api.post('/auth/login', { email, password });
        const { token, account } = response.data.data;
        if (!account || !['ADMIN', 'STAFF'].includes(account.role)) {
          throw new Error('Không có quyền truy cập admin');
        }
        const adminUser: AdminUser = {
          id: account.id,
          name: account.staff?.name || account.email,
          email: account.email,
          role: account.role,
        };
        localStorage.setItem('minimal_admin_token', token);
        set({ user: adminUser, token, isAuthenticated: true });
      },
      logout: () => {
        localStorage.removeItem('minimal_admin_token');
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    { name: 'minimal-admin' }
  )
);
