'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Minus, Plus, Tag, X, ShoppingBag } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatPrice, cn } from '@/lib/utils'

interface Voucher {
  code: string
  type: 'percent' | 'fixed' | 'freeship'
  value: number
  minOrder: number
  label: string
}

const VALID_VOUCHERS: Record<string, Voucher> = {
  MINIMAL20: {
    code: 'MINIMAL20',
    type: 'percent',
    value: 20,
    minOrder: 500000,
    label: 'Giảm 20%',
  },
  SALE15: {
    code: 'SALE15',
    type: 'percent',
    value: 15,
    minOrder: 300000,
    label: 'Giảm 15%',
  },
  FREESHIP: {
    code: 'FREESHIP',
    type: 'freeship',
    value: 30000,
    minOrder: 0,
    label: 'Miễn phí vận chuyển',
  },
}

const SHIPPING_FEE = 30000

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()
  const [voucherCode, setVoucherCode] = useState('')
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null)
  const [voucherError, setVoucherError] = useState('')
  const [voucherLoading, setVoucherLoading] = useState(false)

  const subtotal = total()

  const shippingFee =
    appliedVoucher?.type === 'freeship' || subtotal >= 500000
      ? 0
      : SHIPPING_FEE

  const discountAmount =
    appliedVoucher?.type === 'percent'
      ? Math.round((subtotal * appliedVoucher.value) / 100)
      : appliedVoucher?.type === 'fixed'
      ? appliedVoucher.value
      : 0

  const orderTotal = subtotal - discountAmount + shippingFee

  const handleApplyVoucher = async () => {
    setVoucherError('')
    setVoucherLoading(true)
    await new Promise((r) => setTimeout(r, 500))

    const code = voucherCode.trim().toUpperCase()
    const voucher = VALID_VOUCHERS[code]

    if (!voucher) {
      setVoucherError('Mã giảm giá không hợp lệ')
      setVoucherLoading(false)
      return
    }
    if (subtotal < voucher.minOrder) {
      setVoucherError(
        `Đơn hàng tối thiểu ${formatPrice(voucher.minOrder)} để áp dụng mã này`
      )
      setVoucherLoading(false)
      return
    }

    setAppliedVoucher(voucher)
    setVoucherLoading(false)
    setVoucherCode('')
  }

  const removeVoucher = () => {
    setAppliedVoucher(null)
    setVoucherError('')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-6 py-20">
        <ShoppingBag size={60} className="text-border mb-6" />
        <h1 className="font-display text-3xl font-light text-primary mb-3">
          Giỏ hàng trống
        </h1>
        <p className="text-secondary text-sm mb-8 text-center">
          Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy khám phá bộ sưu tập
          của chúng tôi.
        </p>
        <Link
          href="/products"
          className="px-8 py-3.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border">
        <div className="max-w-container mx-auto px-6 py-8">
          <h1 className="font-display text-4xl font-light text-primary">
            Giỏ hàng
          </h1>
          <p className="text-sm text-secondary mt-1">
            {items.length} sản phẩm
          </p>
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-border text-xs tracking-[0.1em] uppercase text-secondary">
              <div className="col-span-6">Sản phẩm</div>
              <div className="col-span-2 text-center">Giá</div>
              <div className="col-span-2 text-center">Số lượng</div>
              <div className="col-span-2 text-center">Tổng</div>
            </div>

            {/* Items */}
            <div className="divide-y divide-border">
              {items.map((item) => (
                <div key={item.variantId} className="py-5">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    {/* Product */}
                    <div className="md:col-span-6 flex gap-4 items-start">
                      <div className="relative w-20 h-24 flex-shrink-0 bg-[#F0EDE7] overflow-hidden">
                        <Image
                          src={item.imageUrl}
                          alt={item.productName}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.productSlug}`}
                          className="text-sm font-medium text-primary hover:text-accent transition-colors"
                        >
                          {item.productName}
                        </Link>
                        <p className="text-xs text-secondary mt-0.5">
                          {item.color} / {item.size}
                        </p>
                        <div className="md:hidden mt-2">
                          <p className="text-sm font-medium text-primary">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.variantId)}
                          className="flex items-center gap-1 text-xs text-secondary hover:text-error transition-colors mt-2"
                        >
                          <Trash2 size={12} />
                          Xóa
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="hidden md:flex md:col-span-2 justify-center">
                      <span className="text-sm text-secondary">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    {/* Quantity */}
                    <div className="md:col-span-2 flex justify-start md:justify-center">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity - 1)
                          }
                          className="w-8 h-8 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-10 text-center text-sm font-medium text-primary tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity + 1)
                          }
                          className="w-8 h-8 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="hidden md:flex md:col-span-2 justify-center">
                      <span className="text-sm font-medium text-primary">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex justify-between pt-4 border-t border-border">
              <Link
                href="/products"
                className="text-xs tracking-[0.1em] uppercase text-secondary hover:text-primary transition-colors border-b border-secondary hover:border-primary pb-0.5"
              >
                Tiếp tục mua sắm
              </Link>
              <button
                onClick={clearCart}
                className="text-xs tracking-[0.1em] uppercase text-secondary hover:text-error transition-colors"
              >
                Xóa tất cả
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="border border-border p-6">
              <h2 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-6">
                Tóm tắt đơn hàng
              </h2>

              {/* Voucher */}
              <div className="mb-5">
                <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-2">
                  Mã giảm giá
                </label>
                {appliedVoucher ? (
                  <div className="flex items-center justify-between bg-accent/10 border border-accent px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <Tag size={14} className="text-accent" />
                      <div>
                        <p className="text-xs font-medium text-primary">
                          {appliedVoucher.code}
                        </p>
                        <p className="text-[10px] text-secondary">
                          {appliedVoucher.label}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={removeVoucher}
                      className="text-secondary hover:text-error transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={voucherCode}
                      onChange={(e) => {
                        setVoucherCode(e.target.value.toUpperCase())
                        setVoucherError('')
                      }}
                      placeholder="Nhập mã..."
                      className="flex-1 px-3 py-2.5 border border-border text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-primary transition-colors"
                    />
                    <button
                      onClick={handleApplyVoucher}
                      disabled={!voucherCode.trim() || voucherLoading}
                      className="px-4 py-2.5 bg-primary text-white text-xs tracking-[0.1em] uppercase hover:bg-accent transition-colors disabled:opacity-50 whitespace-nowrap"
                    >
                      {voucherLoading ? '...' : 'Áp dụng'}
                    </button>
                  </div>
                )}
                {voucherError && (
                  <p className="text-xs text-error mt-1.5">{voucherError}</p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Tạm tính</span>
                  <span className="text-primary">{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">
                      Giảm giá ({appliedVoucher?.code})
                    </span>
                    <span className="text-error">
                      -{formatPrice(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Phí vận chuyển</span>
                  <span className="text-primary">
                    {shippingFee === 0 ? (
                      <span className="text-accent">Miễn phí</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>
                {subtotal < 500000 && shippingFee > 0 && (
                  <p className="text-xs text-secondary">
                    Mua thêm{' '}
                    <span className="text-primary font-medium">
                      {formatPrice(500000 - subtotal)}
                    </span>{' '}
                    để miễn phí vận chuyển
                  </p>
                )}
              </div>

              <div className="border-t border-border pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-primary">
                    Tổng cộng
                  </span>
                  <span className="font-display text-xl font-light text-primary">
                    {formatPrice(orderTotal)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full py-3.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors text-center"
              >
                Tiến hành thanh toán
              </Link>

              <div className="mt-4 text-center">
                <p className="text-xs text-secondary">
                  Thanh toán an toàn và bảo mật
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
