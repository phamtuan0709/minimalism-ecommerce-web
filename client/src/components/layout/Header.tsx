'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Search,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Áo', href: '/products?category=ao' },
  { label: 'Quần & Váy', href: '/products?category=quan-vay' },
  { label: 'Áo khoác', href: '/products?category=ao-khoac' },
  { label: 'Sale', href: '/products?sort=sale' },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)

  const { itemCount, openCart } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { isAuthenticated } = useAuth()

  const cartCount = itemCount()
  const wishlistCount = wishlistItems.length

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [pathname])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300',
          scrolled
            ? 'backdrop-blur-md bg-bg/95 shadow-sm border-b border-border'
            : 'backdrop-blur-sm bg-bg/90 border-b border-border'
        )}
      >
        <div className="max-w-container mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-xl tracking-[0.3em] font-light text-primary hover:text-accent transition-colors duration-300"
          >
            MINIMAL
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-xs tracking-[0.15em] uppercase transition-colors duration-300',
                  pathname === link.href
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-secondary hover:text-primary transition-colors duration-300"
              aria-label="Tìm kiếm"
            >
              <Search size={18} />
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative text-secondary hover:text-primary transition-colors duration-300"
              aria-label="Yêu thích"
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] w-4 h-4 flex items-center justify-center font-medium">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* User */}
            <Link
              href={isAuthenticated ? '/profile' : '/login'}
              className="text-secondary hover:text-primary transition-colors duration-300"
              aria-label="Tài khoản"
            >
              <User size={18} />
            </Link>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative text-secondary hover:text-primary transition-colors duration-300"
              aria-label="Giỏ hàng"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center font-medium">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-secondary hover:text-primary transition-colors duration-300"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className={cn(
            'absolute left-0 right-0 top-16 bg-bg border-b border-border transition-all duration-300 overflow-hidden',
            searchOpen ? 'max-h-20 py-3' : 'max-h-0 py-0'
          )}
        >
          <form onSubmit={handleSearch} className="max-w-container mx-auto px-6">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full pl-10 pr-4 py-2.5 bg-transparent border border-border text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-primary transition-colors"
                autoFocus={searchOpen}
              />
            </div>
          </form>
        </div>
      </header>

      {/* Mobile Drawer */}
      <>
        <div
          className={cn(
            'fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 md:hidden',
            mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            'fixed top-0 left-0 h-full w-72 bg-bg z-50 transition-transform duration-300 md:hidden',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex items-center justify-between px-6 h-16 border-b border-border">
            <span className="font-display text-xl tracking-[0.3em] font-light text-primary">
              MINIMAL
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-secondary hover:text-primary transition-colors"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm tracking-[0.15em] uppercase transition-colors duration-300',
                  pathname === link.href
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border pt-6 flex flex-col gap-4">
              <Link
                href={isAuthenticated ? '/profile' : '/login'}
                className="text-sm tracking-[0.1em] uppercase text-secondary hover:text-primary transition-colors flex items-center gap-2"
              >
                <User size={16} />
                {isAuthenticated ? 'Tài khoản' : 'Đăng nhập'}
              </Link>
              <Link
                href="/wishlist"
                className="text-sm tracking-[0.1em] uppercase text-secondary hover:text-primary transition-colors flex items-center gap-2"
              >
                <Heart size={16} />
                Yêu thích
                {wishlistCount > 0 && (
                  <span className="bg-accent text-white text-xs px-1.5 py-0.5">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </div>
          </nav>
        </div>
      </>
    </>
  )
}
