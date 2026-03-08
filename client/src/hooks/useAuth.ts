'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Customer } from '@/types'
import api from '@/lib/api'

interface AuthStore {
  user: Customer | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (name: string, email: string, password: string) => Promise<void>
  setUser: (user: Customer) => void
}

export const useAuth = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        const response = await api.post('/auth/login', { email, password })
        const { token, account } = response.data.data
        if (typeof window !== 'undefined') {
          localStorage.setItem('minimal_token', token)
        }
        set({ user: account.customer ?? null, token, isAuthenticated: true })
      },

      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('minimal_token')
        }
        set({ user: null, token: null, isAuthenticated: false })
      },

      register: async (name: string, email: string, password: string) => {
        const response = await api.post('/auth/register', {
          name,
          email,
          password,
        })
        const { token, account } = response.data.data
        if (typeof window !== 'undefined') {
          localStorage.setItem('minimal_token', token)
        }
        set({ user: account.customer ?? null, token, isAuthenticated: true })
      },

      setUser: (user: Customer) => set({ user }),
    }),
    {
      name: 'minimal-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
