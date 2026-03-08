'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, Heart } from 'lucide-react'
import type { Product } from '@/types'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { formatPrice, cn } from '@/lib/utils'

interface QuickViewModalProps {
  product: Product
  onClose: () => void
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

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [quantity, setQuantity] = useState(1)

  const { addItem, openCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const uniqueColors = Array.from(new Set(product.variants.map((v) => v.color)))
  const uniqueSizes = Array.from(new Set(product.variants.map((v) => v.size)))

  useEffect(() => {
    if (uniqueColors.length > 0) setSelectedColor(uniqueColors[0])
    if (uniqueSizes.length > 0) setSelectedSize(uniqueSizes[0])
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const selectedVariant = product.variants.find(
    (v) => v.color === selectedColor && v.size === selectedSize
  )

  const isOutOfStock = selectedVariant ? selectedVariant.stock === 0 : false

  const isSizeAvailable = (size: string) => {
    if (!selectedColor) return true
    return product.variants.some(
      (v) => v.color === selectedColor && v.size === size && v.stock > 0
    )
  }

  const primaryImage =
    product.images.find((img) => img.isPrimary) || product.images[0]

  const handleAddToCart = () => {
    if (!selectedVariant || isOutOfStock) return
    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      imageUrl: primaryImage?.url || '',
      color: selectedColor,
      size: selectedSize,
      price: product.salePrice ?? product.basePrice,
      quantity,
    })
    onClose()
    openCart()
  }

  const wishlisted = isWishlisted(product.id)

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-bg w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 bg-bg border border-border flex items-center justify-center text-secondary hover:text-primary hover:border-primary transition-colors"
          aria-label="Đóng"
        >
          <X size={16} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[400px]">
            {primaryImage && (
              <Image
                src={primaryImage.url}
                alt={primaryImage.altText || product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
            {product.salePrice != null && (
              <div className="absolute top-3 left-3 bg-error text-white text-[10px] px-2 py-1 font-medium">
                -{Math.round(
                  ((product.basePrice - product.salePrice) /
                    product.basePrice) *
                    100
                )}%
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 flex flex-col">
            <p className="text-xs tracking-[0.15em] uppercase text-secondary mb-2">
              {product.category.name}
            </p>
            <h2 className="font-display text-2xl font-light text-primary mb-3">
              {product.name}
            </h2>

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              {product.salePrice != null ? (
                <>
                  <span className="font-display text-2xl font-light text-primary">
                    {formatPrice(product.salePrice)}
                  </span>
                  <span className="text-secondary line-through text-sm">
                    {formatPrice(product.basePrice)}
                  </span>
                </>
              ) : (
                <span className="font-display text-2xl font-light text-primary">
                  {formatPrice(product.basePrice)}
                </span>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-sm text-secondary leading-relaxed mb-5 line-clamp-3">
                {product.description}
              </p>
            )}

            {/* Color Selector */}
            {uniqueColors.length > 0 && (
              <div className="mb-4">
                <p className="text-xs tracking-[0.1em] uppercase text-secondary mb-2.5">
                  Màu sắc:{' '}
                  <span className="text-primary normal-case tracking-normal">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {uniqueColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                      className={cn(
                        'w-7 h-7 border-2 transition-all duration-200',
                        selectedColor === color
                          ? 'border-primary scale-110'
                          : 'border-border hover:border-secondary'
                      )}
                      style={{ backgroundColor: COLOR_MAP[color] || '#ccc' }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {uniqueSizes.length > 0 && (
              <div className="mb-5">
                <p className="text-xs tracking-[0.1em] uppercase text-secondary mb-2.5">
                  Kích cỡ:{' '}
                  <span className="text-primary normal-case tracking-normal">
                    {selectedSize}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {uniqueSizes.map((size) => {
                    const available = isSizeAvailable(size)
                    return (
                      <button
                        key={size}
                        onClick={() => available && setSelectedSize(size)}
                        disabled={!available}
                        className={cn(
                          'min-w-[40px] h-9 px-3 border text-xs tracking-wide transition-all duration-200',
                          !available && 'opacity-40 cursor-not-allowed line-through',
                          selectedSize === size && available
                            ? 'border-primary bg-primary text-white'
                            : available
                            ? 'border-border text-secondary hover:border-primary hover:text-primary'
                            : 'border-border text-secondary'
                        )}
                      >
                        {size}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-xs tracking-[0.1em] uppercase text-secondary">
                Số lượng
              </p>
              <div className="flex items-center border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm font-medium text-primary">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(
                      Math.min(selectedVariant?.stock || 99, quantity + 1)
                    )
                  }
                  className="w-9 h-9 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
              {selectedVariant && selectedVariant.stock <= 5 && selectedVariant.stock > 0 && (
                <span className="text-xs text-error">
                  Còn {selectedVariant.stock} sản phẩm
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-auto">
              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant || isOutOfStock}
                className="flex-1 py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <ShoppingBag size={14} />
                {isOutOfStock ? 'Hết hàng' : 'Thêm vào giỏ'}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  'w-12 border flex items-center justify-center transition-colors duration-300',
                  wishlisted
                    ? 'bg-accent border-accent text-white'
                    : 'border-border text-secondary hover:border-accent hover:text-accent'
                )}
                aria-label={wishlisted ? 'Bỏ yêu thích' : 'Yêu thích'}
              >
                <Heart
                  size={16}
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="text-center text-xs tracking-[0.1em] uppercase text-secondary hover:text-primary transition-colors mt-3 border-b border-transparent hover:border-secondary pb-0.5 self-center"
            >
              Xem chi tiết sản phẩm
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
