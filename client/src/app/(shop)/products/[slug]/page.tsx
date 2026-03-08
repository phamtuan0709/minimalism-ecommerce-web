'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ShoppingBag,
  Heart,
  Minus,
  Plus,
  ChevronDown,
  ChevronUp,
  Star,
  Truck,
  RefreshCw,
  Shield,
} from 'lucide-react'
import { mockProducts, mockReviews } from '@/lib/mockData'
import ProductCard from '@/components/product/ProductCard'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { formatPrice, formatDate, cn } from '@/lib/utils'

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

function AccordionItem({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-t border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-4 text-xs tracking-[0.15em] uppercase text-primary hover:text-accent transition-colors"
      >
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && (
        <div className="pb-4 text-sm text-secondary leading-relaxed">
          {children}
        </div>
      )}
    </div>
  )
}

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const product = mockProducts.find((p) => p.slug === slug)

  if (!product) {
    notFound()
  }

  const [selectedColor, setSelectedColor] = useState(
    product.variants[0]?.color || ''
  )
  const [selectedSize, setSelectedSize] = useState(
    product.variants[0]?.size || ''
  )
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [addedToCart, setAddedToCart] = useState(false)

  const { addItem, openCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const uniqueColors = Array.from(new Set(product.variants.map((v) => v.color)))
  const uniqueSizes = Array.from(new Set(product.variants.map((v) => v.size)))

  const selectedVariant = product.variants.find(
    (v) => v.color === selectedColor && v.size === selectedSize
  )

  const isOutOfStock = selectedVariant ? selectedVariant.stock === 0 : false
  const wishlisted = isWishlisted(product.id)

  const isSizeAvailable = (size: string) => {
    return product.variants.some(
      (v) => v.color === selectedColor && v.size === size && v.stock > 0
    )
  }

  const handleAddToCart = () => {
    if (!selectedVariant || isOutOfStock) return
    const primaryImage =
      product.images.find((img) => img.isPrimary) || product.images[0]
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
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
    openCart()
  }

  const discount =
    product.salePrice != null
      ? Math.round(
          ((product.basePrice - product.salePrice) / product.basePrice) * 100
        )
      : 0

  const relatedProducts = mockProducts
    .filter(
      (p) => p.category.slug === product.category.slug && p.id !== product.id
    )
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-bg">
      {/* Breadcrumb */}
      <div className="border-b border-border">
        <div className="max-w-container mx-auto px-6 py-3">
          <nav className="flex items-center gap-2 text-xs text-secondary">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${product.category.slug}`}
              className="hover:text-primary transition-colors"
            >
              {product.category.name}
            </Link>
            <span>/</span>
            <span className="text-primary">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex sm:flex-col gap-3 sm:w-20">
                {product.images.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      'relative w-16 sm:w-20 aspect-square flex-shrink-0 overflow-hidden',
                      activeImage === idx
                        ? 'border-2 border-primary'
                        : 'border border-border hover:border-secondary'
                    )}
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image */}
            <div className="flex-1 relative aspect-[3/4] overflow-hidden bg-[#F0EDE7]">
              {product.images[activeImage] && (
                <Image
                  src={product.images[activeImage].url}
                  alt={product.images[activeImage].altText || product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              )}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-error text-white text-xs px-2.5 py-1.5">
                  -{discount}%
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <p className="text-xs tracking-[0.2em] uppercase text-secondary mb-2">
              {product.category.name}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-light text-primary mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    className={
                      star <= 4
                        ? 'text-accent fill-accent'
                        : 'text-border fill-border'
                    }
                  />
                ))}
              </div>
              <span className="text-xs text-secondary">
                ({mockReviews.length} đánh giá)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              {product.salePrice != null ? (
                <>
                  <span className="font-display text-3xl font-light text-primary">
                    {formatPrice(product.salePrice)}
                  </span>
                  <span className="text-secondary line-through">
                    {formatPrice(product.basePrice)}
                  </span>
                  <span className="bg-error text-white text-xs px-2 py-0.5">
                    -{discount}%
                  </span>
                </>
              ) : (
                <span className="font-display text-3xl font-light text-primary">
                  {formatPrice(product.basePrice)}
                </span>
              )}
            </div>

            {/* Color Selector */}
            <div className="mb-5">
              <p className="text-xs tracking-[0.1em] uppercase text-secondary mb-3">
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
                      'w-8 h-8 border-2 transition-all duration-200',
                      selectedColor === color
                        ? 'border-primary ring-2 ring-primary ring-offset-1'
                        : 'border-border hover:border-secondary'
                    )}
                    style={{ backgroundColor: COLOR_MAP[color] || '#ccc' }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-[0.1em] uppercase text-secondary">
                  Kích cỡ:{' '}
                  <span className="text-primary normal-case tracking-normal">
                    {selectedSize}
                  </span>
                </p>
                <Link
                  href="/size-guide"
                  className="text-xs text-secondary underline hover:text-primary transition-colors"
                >
                  Bảng kích cỡ
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {uniqueSizes.map((size) => {
                  const available = isSizeAvailable(size)
                  return (
                    <button
                      key={size}
                      onClick={() => available && setSelectedSize(size)}
                      disabled={!available}
                      className={cn(
                        'min-w-[44px] h-10 px-4 border text-sm tracking-wide transition-all duration-200',
                        !available &&
                          'opacity-40 cursor-not-allowed line-through',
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

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-xs tracking-[0.1em] uppercase text-secondary">
                Số lượng
              </p>
              <div className="flex items-center border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-sm font-medium text-primary tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(
                      Math.min(selectedVariant?.stock || 99, quantity + 1)
                    )
                  }
                  className="w-10 h-10 flex items-center justify-center text-secondary hover:text-primary transition-colors"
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
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant || isOutOfStock}
                className={cn(
                  'flex-1 py-3.5 text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-colors duration-300',
                  addedToCart
                    ? 'bg-accent text-white'
                    : !selectedVariant || isOutOfStock
                    ? 'bg-border text-secondary cursor-not-allowed'
                    : 'bg-primary text-white hover:bg-accent'
                )}
              >
                <ShoppingBag size={15} />
                {addedToCart
                  ? 'Đã thêm vào giỏ!'
                  : isOutOfStock
                  ? 'Hết hàng'
                  : 'Thêm vào giỏ hàng'}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  'w-12 border flex items-center justify-center transition-colors duration-300',
                  wishlisted
                    ? 'bg-accent border-accent text-white'
                    : 'border-border text-secondary hover:border-accent hover:text-accent'
                )}
                aria-label={wishlisted ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
              >
                <Heart
                  size={16}
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 border border-border p-4 mb-6">
              {[
                { icon: Truck, label: 'Miễn phí vận chuyển', sub: 'Đơn từ 500K' },
                { icon: RefreshCw, label: 'Đổi trả 30 ngày', sub: 'Miễn phí' },
                { icon: Shield, label: 'Bảo hành', sub: 'Chính hãng' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={18} className="mx-auto text-accent mb-1" />
                  <p className="text-[10px] font-medium text-primary leading-tight">
                    {label}
                  </p>
                  <p className="text-[10px] text-secondary">{sub}</p>
                </div>
              ))}
            </div>

            {/* Accordion Sections */}
            <div>
              <AccordionItem title="Mô tả sản phẩm">
                <p>{product.description}</p>
              </AccordionItem>
              <AccordionItem title="Chất liệu & Bảo quản">
                <p>{product.material}</p>
              </AccordionItem>
              <AccordionItem title="Vận chuyển & Đổi trả">
                <ul className="space-y-2">
                  <li>
                    • Miễn phí vận chuyển cho đơn hàng từ 500,000₫
                  </li>
                  <li>• Giao hàng 2-5 ngày làm việc toàn quốc</li>
                  <li>
                    • Đổi trả miễn phí trong vòng 30 ngày kể từ ngày nhận hàng
                  </li>
                  <li>• Sản phẩm phải còn nguyên tem nhãn và chưa qua sử dụng</li>
                </ul>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 pt-12 border-t border-border">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-secondary mb-2">
                Khách hàng nói gì
              </p>
              <h2 className="font-display text-3xl font-light text-primary">
                Đánh giá sản phẩm
              </h2>
            </div>
            <div className="text-right">
              <p className="font-display text-4xl font-light text-primary">
                4.7
              </p>
              <div className="flex items-center gap-0.5 justify-end">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={12}
                    className={
                      s <= 4
                        ? 'text-accent fill-accent'
                        : 'text-border fill-border'
                    }
                  />
                ))}
              </div>
              <p className="text-xs text-secondary mt-1">
                {mockReviews.length} đánh giá
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockReviews.map((review) => (
              <div key={review.id} className="border border-border p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={12}
                        className={
                          s <= review.rating
                            ? 'text-accent fill-accent'
                            : 'text-border fill-border'
                        }
                      />
                    ))}
                  </div>
                  <span className="text-xs text-secondary">
                    {formatDate(review.createdAt)}
                  </span>
                </div>
                {review.title && (
                  <h4 className="text-sm font-medium text-primary mb-1">
                    {review.title}
                  </h4>
                )}
                <p className="text-sm text-secondary leading-relaxed mb-3">
                  {review.content}
                </p>
                <p className="text-xs font-medium text-primary">
                  {review.customer.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border">
            <div className="mb-8">
              <p className="text-xs tracking-[0.2em] uppercase text-secondary mb-2">
                Có thể bạn thích
              </p>
              <h2 className="font-display text-3xl font-light text-primary">
                Sản phẩm liên quan
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} showActions />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
