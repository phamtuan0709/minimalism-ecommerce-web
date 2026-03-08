'use client'

import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatPrice, cn } from '@/lib/utils'

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, itemCount } =
    useCart()

  const cartTotal = total()
  const count = itemCount()

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/30 z-40 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div
        className={cn(
          'fixed right-0 top-0 h-full w-full sm:w-96 bg-bg z-50 flex flex-col transition-transform duration-300 shadow-2xl',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-primary font-medium">
              Giỏ hàng
            </h2>
            {count > 0 && (
              <p className="text-xs text-secondary mt-0.5">
                {count} sản phẩm
              </p>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-8 h-8 flex items-center justify-center text-secondary hover:text-primary transition-colors border border-transparent hover:border-border"
            aria-label="Đóng giỏ hàng"
          >
            <X size={16} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <ShoppingBag size={40} className="text-border mb-4" />
              <p className="font-display text-xl font-light text-primary mb-2">
                Giỏ hàng trống
              </p>
              <p className="text-sm text-secondary mb-6">
                Hãy thêm sản phẩm vào giỏ hàng của bạn
              </p>
              <button
                onClick={closeCart}
                className="px-6 py-2.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-4 p-4">
                  {/* Image */}
                  <div className="relative w-20 h-24 flex-shrink-0 bg-[#F0EDE7] overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.productName}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.productSlug}`}
                      onClick={closeCart}
                      className="text-sm font-medium text-primary hover:text-accent transition-colors line-clamp-1"
                    >
                      {item.productName}
                    </Link>
                    <p className="text-xs text-secondary mt-0.5">
                      {item.color} / {item.size}
                    </p>
                    <p className="text-sm font-medium text-primary mt-1">
                      {formatPrice(item.price)}
                    </p>

                    {/* Quantity + Remove */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity - 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                          aria-label="Giảm số lượng"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-8 text-center text-xs font-medium text-primary tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity + 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                          aria-label="Tăng số lượng"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="text-secondary hover:text-error transition-colors"
                        aria-label="Xóa khỏi giỏ"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 flex-shrink-0 bg-bg">
            {/* Subtotal */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs tracking-[0.1em] uppercase text-secondary">
                Tạm tính
              </span>
              <span className="font-display text-xl font-light text-primary">
                {formatPrice(cartTotal)}
              </span>
            </div>
            <p className="text-xs text-secondary mb-4">
              Phí vận chuyển sẽ được tính khi thanh toán
            </p>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full py-3 border border-primary text-primary text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-colors duration-300 text-center"
              >
                Xem giỏ hàng
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300 text-center"
              >
                Thanh toán ngay
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
