'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { User, MapPin, Package, Heart, RotateCcw, LogOut, Star } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { formatDate, cn } from '@/lib/utils'

const returnSchema = z.object({
  orderId: z.string().min(3, 'Vui lòng nhập mã đơn hàng'),
  reason: z.string().min(1, 'Vui lòng chọn lý do'),
  description: z.string().optional(),
})

type ReturnFormData = z.infer<typeof returnSchema>

const RETURN_REASONS = [
  'Sản phẩm không đúng mô tả',
  'Sản phẩm bị lỗi/hư hỏng',
  'Sai màu sắc/kích cỡ',
  'Không hài lòng với chất lượng',
  'Muốn đổi sang sản phẩm khác',
  'Lý do khác',
]

const MOCK_REVIEWS = [
  {
    id: 'rev1',
    productName: 'Áo Linen Trắng Tinh',
    orderId: 'MIN240001',
    rating: 5,
    content: 'Sản phẩm chất lượng tốt, đúng như mô tả. Chất linen mát và thoáng.',
    createdAt: '2025-01-20T10:00:00Z',
    status: 'approved',
  },
  {
    id: 'rev2',
    productName: 'Áo Silk Tay Phồng',
    orderId: 'MIN240001',
    rating: 4,
    content: 'Áo đẹp, form ổn. Chất lụa mềm mại, mặc thoải mái.',
    createdAt: '2025-01-22T14:00:00Z',
    status: 'approved',
  },
]

const NAV_ITEMS = [
  { id: 'profile', label: 'Thông tin cá nhân', icon: User, href: '/profile' },
  { id: 'orders', label: 'Đơn hàng của tôi', icon: Package, href: '/orders' },
  { id: 'wishlist', label: 'Yêu thích', icon: Heart, href: '/wishlist' },
  { id: 'returns', label: 'Đổi trả & Đánh giá', icon: RotateCcw, href: '/returns' },
]

export default function ReturnsPage() {
  const { isAuthenticated, logout } = useAuth()
  const [activeTab, setActiveTab] = useState<'returns' | 'reviews'>('returns')
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [newReview, setNewReview] = useState({
    productName: '',
    rating: 5,
    content: '',
  })
  const [reviewSuccess, setReviewSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReturnFormData>({
    resolver: zodResolver(returnSchema),
  })

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-secondary mb-4">
            Bạn cần đăng nhập để xem trang này
          </p>
          <Link
            href="/login"
            className="px-6 py-3 bg-primary text-white text-xs tracking-widest uppercase hover:bg-accent transition-colors"
          >
            Đăng nhập
          </Link>
        </div>
      </div>
    )
  }

  const onReturnSubmit = async (data: ReturnFormData) => {
    await new Promise((r) => setTimeout(r, 800))
    setSubmitSuccess(true)
    reset()
    setTimeout(() => setSubmitSuccess(false), 4000)
  }

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await new Promise((r) => setTimeout(r, 600))
    setReviewSuccess(true)
    setNewReview({ productName: '', rating: 5, content: '' })
    setTimeout(() => setReviewSuccess(false), 3000)
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border">
        <div className="max-w-container mx-auto px-6 py-8">
          <h1 className="font-display text-4xl font-light text-primary">
            Đổi trả & Đánh giá
          </h1>
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                const isActive = item.id === 'returns'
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

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="flex border-b border-border mb-6">
              {[
                { id: 'returns', label: 'Yêu cầu đổi trả' },
                { id: 'reviews', label: 'Đánh giá của tôi' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'returns' | 'reviews')}
                  className={cn(
                    'px-5 py-3 text-xs tracking-[0.1em] uppercase transition-colors border-b-2',
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-secondary hover:text-primary'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Returns Tab */}
            {activeTab === 'returns' && (
              <div>
                {/* Policy Info */}
                <div className="bg-accent/10 border border-accent/30 p-4 mb-6">
                  <h3 className="text-xs tracking-[0.15em] uppercase text-primary mb-2">
                    Chính sách đổi trả
                  </h3>
                  <ul className="text-sm text-secondary space-y-1">
                    <li>• Đổi trả miễn phí trong 30 ngày kể từ ngày nhận hàng</li>
                    <li>• Sản phẩm còn nguyên tem nhãn, chưa qua sử dụng</li>
                    <li>• Xử lý trong 3-5 ngày làm việc</li>
                  </ul>
                </div>

                {submitSuccess && (
                  <div className="mb-5 px-4 py-3 bg-accent/10 border border-accent text-sm text-primary">
                    Yêu cầu đổi trả đã được gửi thành công. Chúng tôi sẽ liên
                    hệ trong 24 giờ.
                  </div>
                )}

                {/* Return Form */}
                <form onSubmit={handleSubmit(onReturnSubmit)} className="space-y-5">
                  <h3 className="text-xs tracking-[0.2em] uppercase text-primary mb-4">
                    Tạo yêu cầu đổi trả
                  </h3>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Mã đơn hàng *
                    </label>
                    <input
                      {...register('orderId')}
                      placeholder="VD: MIN240001"
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors bg-bg',
                        errors.orderId
                          ? 'border-error'
                          : 'border-border focus:border-primary'
                      )}
                    />
                    {errors.orderId && (
                      <p className="text-xs text-error mt-1">
                        {errors.orderId.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Lý do đổi trả *
                    </label>
                    <select
                      {...register('reason')}
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary focus:outline-none transition-colors bg-bg cursor-pointer',
                        errors.reason
                          ? 'border-error'
                          : 'border-border focus:border-primary'
                      )}
                    >
                      <option value="">Chọn lý do...</option>
                      {RETURN_REASONS.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                    {errors.reason && (
                      <p className="text-xs text-error mt-1">
                        {errors.reason.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Mô tả chi tiết (tùy chọn)
                    </label>
                    <textarea
                      {...register('description')}
                      placeholder="Mô tả vấn đề cụ thể..."
                      rows={4}
                      className="w-full px-4 py-3 border border-border text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-primary transition-colors resize-none bg-bg"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-7 py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
                  >
                    Gửi yêu cầu
                  </button>
                </form>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div>
                {/* Existing Reviews */}
                {MOCK_REVIEWS.length > 0 && (
                  <div className="space-y-4 mb-8">
                    <h3 className="text-xs tracking-[0.15em] uppercase text-primary mb-4">
                      Đánh giá đã gửi
                    </h3>
                    {MOCK_REVIEWS.map((review) => (
                      <div key={review.id} className="border border-border p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-sm font-medium text-primary">
                              {review.productName}
                            </p>
                            <p className="text-xs text-secondary mt-0.5">
                              Đơn hàng #{review.orderId} •{' '}
                              {formatDate(review.createdAt)}
                            </p>
                          </div>
                          <span
                            className={cn(
                              'text-[10px] px-2 py-0.5 uppercase tracking-wide',
                              review.status === 'approved'
                                ? 'bg-green-50 text-green-600'
                                : 'bg-yellow-50 text-yellow-600'
                            )}
                          >
                            {review.status === 'approved'
                              ? 'Đã duyệt'
                              : 'Chờ duyệt'}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5 mb-2">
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
                        <p className="text-sm text-secondary">
                          {review.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Write New Review */}
                <div className="border border-border p-5">
                  <h3 className="text-xs tracking-[0.15em] uppercase text-primary mb-4">
                    Viết đánh giá mới
                  </h3>

                  {reviewSuccess && (
                    <div className="mb-4 px-4 py-3 bg-accent/10 border border-accent text-sm text-primary">
                      Đánh giá đã được gửi, đang chờ xét duyệt.
                    </div>
                  )}

                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                        Tên sản phẩm
                      </label>
                      <input
                        value={newReview.productName}
                        onChange={(e) =>
                          setNewReview({
                            ...newReview,
                            productName: e.target.value,
                          })
                        }
                        placeholder="Nhập tên sản phẩm..."
                        required
                        className="w-full px-4 py-3 border border-border text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-primary transition-colors bg-bg"
                      />
                    </div>

                    <div>
                      <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-2">
                        Đánh giá
                      </label>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              setNewReview({ ...newReview, rating: star })
                            }
                            className="p-1"
                          >
                            <Star
                              size={20}
                              className={
                                star <= newReview.rating
                                  ? 'text-accent fill-accent'
                                  : 'text-border hover:text-accent transition-colors'
                              }
                            />
                          </button>
                        ))}
                        <span className="text-xs text-secondary ml-2">
                          {newReview.rating}/5
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                        Nhận xét
                      </label>
                      <textarea
                        value={newReview.content}
                        onChange={(e) =>
                          setNewReview({ ...newReview, content: e.target.value })
                        }
                        placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."
                        rows={4}
                        required
                        className="w-full px-4 py-3 border border-border text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-primary transition-colors resize-none bg-bg"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-7 py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
                    >
                      Gửi đánh giá
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
