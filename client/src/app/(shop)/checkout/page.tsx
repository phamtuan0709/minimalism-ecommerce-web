'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, CreditCard, Truck, Smartphone } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatPrice, cn } from '@/lib/utils'
import Image from 'next/image'

const shippingSchema = z.object({
  fullName: z.string().min(2, 'Vui lòng nhập họ tên'),
  phone: z
    .string()
    .min(10, 'Số điện thoại không hợp lệ')
    .max(11, 'Số điện thoại không hợp lệ'),
  email: z.string().email('Email không hợp lệ'),
  address: z.string().min(5, 'Vui lòng nhập địa chỉ'),
  district: z.string().min(2, 'Vui lòng nhập quận/huyện'),
  city: z.string().min(2, 'Vui lòng chọn tỉnh/thành'),
  note: z.string().optional(),
})

type ShippingFormData = z.infer<typeof shippingSchema>

const STEPS = [
  { id: 1, label: 'Thông tin giao hàng' },
  { id: 2, label: 'Phương thức thanh toán' },
  { id: 3, label: 'Xác nhận đơn hàng' },
]

const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Thanh toán khi nhận hàng',
    sub: 'Trả tiền mặt khi nhận được hàng',
    icon: Truck,
  },
  {
    id: 'bank',
    label: 'Chuyển khoản ngân hàng',
    sub: 'Vietcombank, BIDV, Techcombank...',
    icon: CreditCard,
  },
  {
    id: 'momo',
    label: 'Ví MoMo',
    sub: 'Thanh toán qua ví điện tử MoMo',
    icon: Smartphone,
  },
]

const CITIES = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Hải Phòng',
  'Cần Thơ',
  'An Giang',
  'Bình Dương',
  'Đồng Nai',
  'Khác',
]

const SHIPPING_FEE = 30000

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const subtotal = total()
  const shippingFee = subtotal >= 500000 ? 0 : SHIPPING_FEE
  const orderTotal = subtotal + shippingFee

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<ShippingFormData>({
    resolver: zodResolver(shippingSchema),
  })

  const onShippingSubmit = (data: ShippingFormData) => {
    setStep(2)
  }

  const handlePlaceOrder = async () => {
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 1500))
    clearCart()
    const orderRef = 'MIN' + Date.now().toString().slice(-6)
    router.push(`/order-success?ref=${orderRef}&total=${orderTotal}`)
  }

  if (items.length === 0 && step === 1) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center">
        <p className="text-secondary mb-4">Giỏ hàng của bạn đang trống</p>
        <a
          href="/products"
          className="px-6 py-3 bg-primary text-white text-xs tracking-widest uppercase hover:bg-accent transition-colors"
        >
          Tiếp tục mua sắm
        </a>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border">
        <div className="max-w-container mx-auto px-6 py-6">
          <h1 className="font-display text-3xl font-light text-primary text-center mb-6">
            Thanh toán
          </h1>

          {/* Progress Steps */}
          <div className="flex items-center justify-center max-w-md mx-auto">
            {STEPS.map((s, idx) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      'w-8 h-8 flex items-center justify-center text-xs font-medium transition-colors',
                      step > s.id
                        ? 'bg-accent text-white'
                        : step === s.id
                        ? 'bg-primary text-white'
                        : 'bg-border text-secondary'
                    )}
                  >
                    {step > s.id ? <Check size={14} /> : s.id}
                  </div>
                  <span
                    className={cn(
                      'text-[10px] tracking-wide mt-1.5 whitespace-nowrap',
                      step >= s.id ? 'text-primary' : 'text-secondary'
                    )}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div
                    className={cn(
                      'flex-1 h-px mx-2 mb-4 transition-colors',
                      step > s.id ? 'bg-accent' : 'bg-border'
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Shipping Info */}
            {step === 1 && (
              <form onSubmit={handleSubmit(onShippingSubmit)}>
                <h2 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-6">
                  Thông tin giao hàng
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Họ và tên *
                    </label>
                    <input
                      {...register('fullName')}
                      placeholder="Nguyễn Văn A"
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors',
                        errors.fullName
                          ? 'border-error focus:border-error'
                          : 'border-border focus:border-primary'
                      )}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-error mt-1">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Số điện thoại *
                    </label>
                    <input
                      {...register('phone')}
                      placeholder="0901234567"
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors',
                        errors.phone
                          ? 'border-error focus:border-error'
                          : 'border-border focus:border-primary'
                      )}
                    />
                    {errors.phone && (
                      <p className="text-xs text-error mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Email *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="email@example.com"
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors',
                        errors.email
                          ? 'border-error focus:border-error'
                          : 'border-border focus:border-primary'
                      )}
                    />
                    {errors.email && (
                      <p className="text-xs text-error mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Địa chỉ *
                    </label>
                    <input
                      {...register('address')}
                      placeholder="Số nhà, tên đường, phường/xã"
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors',
                        errors.address
                          ? 'border-error focus:border-error'
                          : 'border-border focus:border-primary'
                      )}
                    />
                    {errors.address && (
                      <p className="text-xs text-error mt-1">
                        {errors.address.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Quận/Huyện *
                    </label>
                    <input
                      {...register('district')}
                      placeholder="Quận 1"
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors',
                        errors.district
                          ? 'border-error focus:border-error'
                          : 'border-border focus:border-primary'
                      )}
                    />
                    {errors.district && (
                      <p className="text-xs text-error mt-1">
                        {errors.district.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Tỉnh/Thành phố *
                    </label>
                    <select
                      {...register('city')}
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary focus:outline-none transition-colors bg-bg cursor-pointer',
                        errors.city
                          ? 'border-error focus:border-error'
                          : 'border-border focus:border-primary'
                      )}
                    >
                      <option value="">Chọn tỉnh/thành...</option>
                      {CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                    {errors.city && (
                      <p className="text-xs text-error mt-1">
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Ghi chú (tùy chọn)
                    </label>
                    <textarea
                      {...register('note')}
                      placeholder="Ghi chú cho đơn hàng..."
                      rows={3}
                      className="w-full px-4 py-3 border border-border text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 px-8 py-3.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
                >
                  Tiếp tục
                </button>
              </form>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <div>
                <h2 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-6">
                  Phương thức thanh toán
                </h2>

                <div className="space-y-3 mb-6">
                  {PAYMENT_METHODS.map((method) => {
                    const Icon = method.icon
                    return (
                      <label
                        key={method.id}
                        className={cn(
                          'flex items-center gap-4 p-4 border cursor-pointer transition-colors',
                          paymentMethod === method.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-secondary'
                        )}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={() => setPaymentMethod(method.id)}
                          className="sr-only"
                        />
                        <div
                          className={cn(
                            'w-5 h-5 border-2 flex items-center justify-center flex-shrink-0 transition-colors',
                            paymentMethod === method.id
                              ? 'border-primary'
                              : 'border-border'
                          )}
                        >
                          {paymentMethod === method.id && (
                            <div className="w-2.5 h-2.5 bg-primary" />
                          )}
                        </div>
                        <Icon
                          size={20}
                          className={cn(
                            'flex-shrink-0 transition-colors',
                            paymentMethod === method.id
                              ? 'text-primary'
                              : 'text-secondary'
                          )}
                        />
                        <div>
                          <p className="text-sm font-medium text-primary">
                            {method.label}
                          </p>
                          <p className="text-xs text-secondary mt-0.5">
                            {method.sub}
                          </p>
                        </div>
                      </label>
                    )
                  })}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="px-6 py-3 border border-border text-secondary text-xs tracking-[0.2em] uppercase hover:border-primary hover:text-primary transition-colors"
                  >
                    Quay lại
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-8 py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
                  >
                    Tiếp tục
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div>
                <h2 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-6">
                  Xác nhận đơn hàng
                </h2>

                {/* Shipping Info Summary */}
                <div className="border border-border p-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs tracking-[0.1em] uppercase text-secondary">
                      Thông tin giao hàng
                    </h3>
                    <button
                      onClick={() => setStep(1)}
                      className="text-xs text-accent hover:text-primary transition-colors"
                    >
                      Thay đổi
                    </button>
                  </div>
                  <div className="text-sm text-primary space-y-1">
                    <p className="font-medium">{getValues('fullName')}</p>
                    <p className="text-secondary">{getValues('phone')}</p>
                    <p className="text-secondary">{getValues('email')}</p>
                    <p className="text-secondary">
                      {getValues('address')}, {getValues('district')},{' '}
                      {getValues('city')}
                    </p>
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="border border-border p-4 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs tracking-[0.1em] uppercase text-secondary">
                      Phương thức thanh toán
                    </h3>
                    <button
                      onClick={() => setStep(2)}
                      className="text-xs text-accent hover:text-primary transition-colors"
                    >
                      Thay đổi
                    </button>
                  </div>
                  <p className="text-sm text-primary">
                    {
                      PAYMENT_METHODS.find((m) => m.id === paymentMethod)
                        ?.label
                    }
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 border border-border text-secondary text-xs tracking-[0.2em] uppercase hover:border-primary hover:text-primary transition-colors"
                  >
                    Quay lại
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                    className="flex-1 py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Đang đặt hàng...' : 'Đặt hàng'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="border border-border p-5 sticky top-24">
              <h2 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-4">
                Đơn hàng ({items.length} sản phẩm)
              </h2>

              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.variantId} className="flex gap-3">
                    <div className="relative w-14 h-16 flex-shrink-0 bg-[#F0EDE7] overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.productName}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-primary line-clamp-1">
                        {item.productName}
                      </p>
                      <p className="text-[10px] text-secondary mt-0.5">
                        {item.color} / {item.size}
                      </p>
                      <p className="text-xs text-primary mt-1">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Tạm tính</span>
                  <span className="text-primary">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Vận chuyển</span>
                  <span className="text-primary">
                    {shippingFee === 0 ? (
                      <span className="text-accent">Miễn phí</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between font-medium pt-2 border-t border-border">
                  <span className="text-sm text-primary">Tổng cộng</span>
                  <span className="font-display text-xl font-light text-primary">
                    {formatPrice(orderTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
