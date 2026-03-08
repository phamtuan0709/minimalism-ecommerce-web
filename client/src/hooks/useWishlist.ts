'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistStore {
  items: string[]
  toggleWishlist: (productId: string) => void
  isWishlisted: (productId: string) => boolean
  clearWishlist: () => void
}

export const useWishlist = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggleWishlist: (productId: string) =>
        set((state) => {
          if (state.items.includes(productId)) {
            return { items: state.items.filter((id) => id !== productId) }
          }
          return { items: [...state.items, productId] }
        }),
      isWishlisted: (productId: string) => get().items.includes(productId),
      clearWishlist: () => set({ items: [] }),
    }),
    { name: 'minimal-wishlist' }
  )
)
