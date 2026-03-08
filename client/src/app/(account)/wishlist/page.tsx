'use client'

import Link from 'next/link'
import Image from 'next/image'
import { User, MapPin, Package, Heart, RotateCcw, LogOut, ShoppingBag, X } from 'lucide-react'
import { useWishlist } from '@/hooks/useWishlist'
import { useAuth } from '@/hooks/useAuth'
import { useCart } from '@/hooks/useCart'
import { mockProducts } from '@/lib/mockData'
import { formatPrice, cn } from '@/lib/utils'

const NAV_ITEMS = [
  { id: 'profile', label: 'Thông tin cá nhân', icon: User, href: '/profile' },
  { id: 'orders', label: 'Đơn hàng của tôi', icon: Package, href: '/orders' },
  { id: 'wishlist', label: 'Yêu thích', icon: Heart, href: '/wishlist' },
  { id: 'returns', label: 'Đổi trả & Đánh giá', icon: RotateCcw, href: '/returns' },
]

export default function WishlistPage() {
  const { items: wishlistIds, toggleWishlist } = useWishlist()
  const { isAuthenticated, logout } = useAuth()
  const { addItem, openCart } = useCart()

  const wishlistProducts = mockProducts.filter((p) =>
    wishlistIds.includes(p.id)
  )

  const handleAddToCart = (product: (typeof mockProducts)[0]) => {
    const firstVariant = product.variants[0]
    if (!firstVariant) return
    addItem({
      variantId: firstVariant.id,
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      imageUrl: product.images[0]?.url || '',
      color: firstVariant.color,
      size: firstVariant.size,
      price: product.salePrice ?? product.basePrice,
      quantity: 1,
    })
    openCart()
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border">
        <div className="max-w-container mx-auto px-6 py-8">
          <h1 className="font-display text-4xl font-light text-primary">
            Yêu thích
          </h1>
          <p className="text-secondary text-sm mt-1">
            {wishlistProducts.length} sản phẩm
          </p>
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          {isAuthenticated && (
            <aside className="lg:col-span-1">
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon
                  const isActive = item.id === 'wishlist'
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-secondary hover:text-primary hover:bg-border/50'
                      )}
                    >
                      <Icon size={16} />
                      {item.label}
                    </Link>
                  )
                })}
                <button
                  onClick={() => logout()}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-secondary hover:text-error transition-colors"
                >
                  <LogOut size={16} />
                  Đăng xuất
                </button>
              </nav>
            </aside>
          )}

          {/* Wishlist Content */}
          <div className={cn(isAuthenticated ? 'lg:col-span-3' : 'lg:col-span-4')}>
            {wishlistProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Heart size={50} className="text-border mb-5" />
                <h2 className="font-display text-2xl font-light text-primary mb-2">
                  Danh sách yêu thích trống
                </h2>
                <p className="text-sm text-secondary mb-6 max-w-xs">
                  Lưu những sản phẩm yêu thích để dễ dàng tìm lại và mua sắm
                  sau này
                </p>
                <Link
                  href="/products"
                  className="px-7 py-3.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
                >
                  Khám phá sản phẩm
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {wishlistProducts.map((product) => {
                  const primaryImage =
                    product.images.find((img) => img.isPrimary) ||
                    product.images[0]
                  const discount =
                    product.salePrice != null
                      ? Math.round(
                          ((product.basePrice - product.salePrice) /
                            product.basePrice) *
                            100
                        )
                      : 0

                  return (
                    <div key={product.id} className="group relative">
                      {/* Remove Button */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-2 right-2 z-10 w-7 h-7 bg-bg border border-border flex items-center justify-center text-secondary hover:text-error hover:border-error transition-colors"
                        aria-label="Xóa khỏi yêu thích"
                      >
                        <X size={12} />
                      </button>

                      {/* Image */}
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#F0EDE7] mb-3">
                        <Link href={`/products/${product.slug}`}>
                          {primaryImage && (
                            <Image
                              src={primaryImage.url}
                              alt={primaryImage.altText || product.name}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                              sizes="(max-width: 640px) 50vw, 25vw"
                            />
                          )}
                        </Link>
                        {discount > 0 && (
                          <div className="absolute top-2 left-2 bg-error text-white text-[10px] px-2 py-0.5">
                            -{discount}%
                          </div>
                        )}

                        {/* Add to Cart Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-primary/90 py-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="w-full flex items-center justify-center gap-2 text-white text-xs tracking-[0.1em] uppercase"
                          >
                            <ShoppingBag size={13} />
                            Thêm vào giỏ
                          </button>
                        </div>
                      </div>

                      {/* Info */}
                      <Link href={`/products/${product.slug}`}>
                        <h3 className="text-sm font-medium text-primary hover:text-accent transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        {product.salePrice != null ? (
                          <>
                            <span className="text-sm font-medium text-primary">
                              {formatPrice(product.salePrice)}
                            </span>
                            <span className="text-xs text-secondary line-through">
                              {formatPrice(product.basePrice)}
                            </span>
                          </>
                        ) : (
                          <span className="text-sm font-medium text-primary">
                            {formatPrice(product.basePrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
