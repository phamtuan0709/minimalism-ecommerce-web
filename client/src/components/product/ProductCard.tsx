'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Eye, ShoppingCart } from 'lucide-react'
import type { Product } from '@/types'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { formatPrice, cn } from '@/lib/utils'
import QuickViewModal from './QuickViewModal'

interface ProductCardProps {
  product: Product
  showActions?: boolean
}

const COLOR_MAP: Record<string, string> = {
  Trắng: '#FFFFFF',
  'Trắng ngà': '#FFFEF0',
  Đen: '#1C1C1A',
  Xám: '#9CA3AF',
  Be: '#C5A882',
  'Hồng pastel': '#FFB5C8',
  Kem: '#FFF5E0',
  Caramel: '#C68642',
  'Xanh nhạt': '#B0D4E8',
  'Xanh navy': '#1B2A4A',
  'Xanh lá': '#4A7C59',
  'Đỏ đô': '#8B1A1A',
}

export default function ProductCard({
  product,
  showActions = true,
}: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const [hoveredImage, setHoveredImage] = useState(false)
  const { addItem, openCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const primaryImage =
    product.images.find((img) => img.isPrimary) || product.images[0]
  const secondaryImage = product.images.find((img) => !img.isPrimary)

  const uniqueColors = Array.from(new Set(product.variants.map((v) => v.color))).slice(0, 4)

  const discount =
    product.salePrice != null
      ? Math.round(
          ((product.basePrice - product.salePrice) / product.basePrice) * 100
        )
      : 0

  const handleAddToCart = () => {
    const firstVariant = product.variants[0]
    if (!firstVariant) return
    addItem({
      variantId: firstVariant.id,
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      imageUrl: primaryImage?.url || '',
      color: firstVariant.color,
      size: firstVariant.size,
      price: product.salePrice ?? product.basePrice,
      quantity: 1,
    })
    openCart()
  }

  const wishlisted = isWishlisted(product.id)

  return (
    <>
      <div className="group">
        {/* Image Container */}
        <div
          className="relative aspect-[3/4] overflow-hidden bg-[#F0EDE7]"
          onMouseEnter={() => setHoveredImage(true)}
          onMouseLeave={() => setHoveredImage(false)}
        >
          <Link href={`/products/${product.slug}`} className="block w-full h-full">
            {primaryImage && (
              <Image
                src={
                  hoveredImage && secondaryImage
                    ? secondaryImage.url
                    : primaryImage.url
                }
                alt={primaryImage.altText || product.name}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            )}
          </Link>

          {/* Sale Badge */}
          {product.salePrice != null && discount > 0 && (
            <div className="absolute top-3 left-3 bg-error text-white text-[10px] px-2 py-1 font-medium tracking-wide z-10">
              -{discount}%
            </div>
          )}

          {/* Flash Sale Badge */}
          {product.isFlashSale && (
            <div className="absolute top-3 left-3 bg-accent text-white text-[10px] px-2 py-1 font-medium tracking-wide z-10">
              Flash Sale
            </div>
          )}

          {/* Action Buttons */}
          {showActions && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-10">
              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  'w-9 h-9 border flex items-center justify-center transition-all duration-300',
                  wishlisted
                    ? 'bg-accent border-accent text-white'
                    : 'bg-bg border-border text-secondary hover:bg-accent hover:border-accent hover:text-white'
                )}
                aria-label={wishlisted ? 'Bỏ yêu thích' : 'Yêu thích'}
              >
                <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>

              {/* Quick View */}
              <button
                onClick={() => setQuickViewOpen(true)}
                className="w-9 h-9 bg-bg border border-border text-secondary hover:bg-primary hover:border-primary hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Xem nhanh"
              >
                <Eye size={14} />
              </button>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="w-9 h-9 bg-bg border border-border text-secondary hover:bg-primary hover:border-primary hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Thêm vào giỏ"
              >
                <ShoppingCart size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="pt-3">
          {/* Name */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-sm font-medium tracking-wide text-primary hover:text-accent transition-colors duration-300 line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Color Dots */}
          {uniqueColors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-1.5">
              {uniqueColors.map((color) => (
                <div
                  key={color}
                  title={color}
                  className="w-3 h-3 border border-border"
                  style={{ backgroundColor: COLOR_MAP[color] || '#ccc' }}
                />
              ))}
              {product.variants.length >
                uniqueColors.length * product.variants.filter(v => v.color === uniqueColors[0]).length && (
                <span className="text-[10px] text-secondary">
                  +{uniqueColors.length}
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mt-1.5">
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
      </div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickViewOpen(false)}
        />
      )}
    </>
  )
}
