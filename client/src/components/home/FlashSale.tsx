'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { flashSaleProducts } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/hooks/useCart'
import { ShoppingBag } from 'lucide-react'

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const diff = targetDate.getTime() - Date.now()
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 })
        return
      }
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      setTimeLeft({ hours, minutes, seconds })
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  return timeLeft
}

function CountdownUnit({
  value,
  label,
}: {
  value: number
  label: string
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white/10 border border-white/20 w-14 h-14 flex items-center justify-center">
        <span className="font-display text-2xl font-light text-white tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] tracking-[0.15em] uppercase text-white/50 mt-1.5">
        {label}
      </span>
    </div>
  )
}

export default function FlashSale() {
  const { addItem, openCart } = useCart()

  // End of day countdown
  const endTime = new Date()
  endTime.setHours(23, 59, 59, 0)
  const timeLeft = useCountdown(endTime)

  const handleAddToCart = (product: (typeof flashSaleProducts)[0]) => {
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

  const displayProducts = flashSaleProducts.slice(0, 4)

  return (
    <section className="py-20 bg-primary">
      <div className="max-w-container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
              Ưu đãi hôm nay
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white">
              Flash Sale
            </h2>
          </div>

          {/* Countdown */}
          <div>
            <p className="text-xs tracking-[0.15em] uppercase text-white/50 mb-3 text-center sm:text-right">
              Kết thúc sau
            </p>
            <div className="flex items-end gap-3">
              <CountdownUnit value={timeLeft.hours} label="Giờ" />
              <span className="font-display text-2xl text-white/40 mb-3">:</span>
              <CountdownUnit value={timeLeft.minutes} label="Phút" />
              <span className="font-display text-2xl text-white/40 mb-3">:</span>
              <CountdownUnit value={timeLeft.seconds} label="Giây" />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {displayProducts.map((product) => {
              const discount = product.salePrice
                ? Math.round(
                    ((product.basePrice - product.salePrice) /
                      product.basePrice) *
                      100
                  )
                : 0
              return (
                <div
                  key={product.id}
                  className="group bg-white/5 border border-white/10 hover:border-white/20 transition-colors duration-300"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={product.images[0]?.url || ''}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    {/* Discount Badge */}
                    {discount > 0 && (
                      <div className="absolute top-3 left-3 bg-error text-white text-xs px-2 py-1 font-medium">
                        -{discount}%
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <Link href={`/products/${product.slug}`}>
                      <h3 className="text-sm font-medium tracking-wide text-white hover:text-accent transition-colors duration-300 mb-2 line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-col">
                        {product.salePrice && (
                          <span className="text-accent font-medium text-sm">
                            {formatPrice(product.salePrice)}
                          </span>
                        )}
                        <span
                          className={
                            product.salePrice
                              ? 'text-white/40 text-xs line-through'
                              : 'text-white text-sm font-medium'
                          }
                        >
                          {formatPrice(product.basePrice)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-8 h-8 bg-white/10 hover:bg-accent border border-white/20 hover:border-accent flex items-center justify-center transition-all duration-300 flex-shrink-0"
                        aria-label="Thêm vào giỏ"
                      >
                        <ShoppingBag size={14} className="text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center text-white/40 py-12">
            <p>Không có sản phẩm flash sale lúc này.</p>
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            href="/products?sort=sale"
            className="inline-block px-8 py-3.5 border border-white/30 text-white text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-primary transition-colors duration-300"
          >
            Xem tất cả ưu đãi
          </Link>
        </div>
      </div>
    </section>
  )
}
