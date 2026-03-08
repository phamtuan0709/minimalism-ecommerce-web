'use client'

import { useState } from 'react'
import Link from 'next/link'
import { User, MapPin, Package, Heart, RotateCcw, LogOut, ChevronDown, ChevronRight } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { formatPrice, formatDate, cn } from '@/lib/utils'

type OrderStatus = 'all' | 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled'

const STATUS_LABELS: Record<string, string> = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  shipping: 'Đang giao',
  delivered: 'Đã giao',
  cancelled: 'Đã hủy',
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-600 bg-yellow-50',
  confirmed: 'text-blue-600 bg-blue-50',
  shipping: 'text-orange-600 bg-orange-50',
  delivered: 'text-green-600 bg-green-50',
  cancelled: 'text-red-600 bg-red-50',
}

const MOCK_ORDERS = [
  {
    id: 'MIN240001',
    status: 'delivered',
    subtotal: 2180000,
    discount: 0,
    shippingFee: 0,
    total: 2180000,
    paymentMethod: 'COD',
    createdAt: '2025-01-15T10:00:00Z',
    items: [
      {
        id: 'oi1',
        quantity: 1,
        price: 890000,
        productName: 'Áo Linen Trắng Tinh',
        variantInfo: 'Trắng / M',
      },
      {
        id: 'oi2',
        quantity: 1,
        price: 1290000,
        productName: 'Áo Silk Tay Phồng',
        variantInfo: 'Trắng ngà / S',
      },
    ],
  },
  {
    id: 'MIN240002',
    status: 'shipping',
    subtotal: 1890000,
    discount: 189000,
    shippingFee: 0,
    total: 1701000,
    paymentMethod: 'Chuyển khoản',
    createdAt: '2025-02-10T14:30:00Z',
    items: [
      {
        id: 'oi3',
        quantity: 1,
        price: 1890000,
        productName: 'Áo Khoác Bomber Tối Giản',
        variantInfo: 'Đen / M',
      },
    ],
  },
  {
    id: 'MIN240003',
    status: 'pending',
    subtotal: 790000,
    discount: 0,
    shippingFee: 30000,
    total: 820000,
    paymentMethod: 'MoMo',
    createdAt: '2025-02-28T09:15:00Z',
    items: [
      {
        id: 'oi4',
        quantity: 2,
        price: 395000,
        productName: 'Quần Culottes Xám',
        variantInfo: 'Xám / S',
      },
    ],
  },
]

const TIMELINE_STEPS = {
  pending: 1,
  confirmed: 2,
  shipping: 3,
  delivered: 4,
}

const NAV_ITEMS = [
  { id: 'profile', label: 'Thông tin cá nhân', icon: User, href: '/profile' },
  { id: 'orders', label: 'Đơn hàng của tôi', icon: Package, href: '/orders' },
  { id: 'wishlist', label: 'Yêu thích', icon: Heart, href: '/wishlist' },
  { id: 'returns', label: 'Đổi trả & Đánh giá', icon: RotateCcw, href: '/returns' },
]

export default function OrdersPage() {
  const { user, logout, isAuthenticated } = useAuth()
  const [activeStatus, setActiveStatus] = useState<OrderStatus>('all')
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)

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

  const filteredOrders =
    activeStatus === 'all'
      ? MOCK_ORDERS
      : MOCK_ORDERS.filter((o) => o.status === activeStatus)

  const TABS: { id: OrderStatus; label: string }[] = [
    { id: 'all', label: 'Tất cả' },
    { id: 'pending', label: 'Chờ xác nhận' },
    { id: 'confirmed', label: 'Đã xác nhận' },
    { id: 'shipping', label: 'Đang giao' },
    { id: 'delivered', label: 'Đã giao' },
    { id: 'cancelled', label: 'Đã hủy' },
  ]

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border">
        <div className="max-w-container mx-auto px-6 py-8">
          <h1 className="font-display text-4xl font-light text-primary">
            Đơn hàng của tôi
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
                const isActive = item.id === 'orders'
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

          {/* Orders Content */}
          <div className="lg:col-span-3">
            {/* Status Tabs */}
            <div className="flex overflow-x-auto border-b border-border mb-6 scrollbar-hide">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveStatus(tab.id)}
                  className={cn(
                    'px-4 py-3 text-xs tracking-[0.1em] uppercase whitespace-nowrap transition-colors border-b-2',
                    activeStatus === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-secondary hover:text-primary'
                  )}
                >
                  {tab.label}
                  {tab.id !== 'all' && (
                    <span className="ml-1.5 text-[10px]">
                      ({MOCK_ORDERS.filter((o) => o.status === tab.id).length})
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Orders List */}
            {filteredOrders.length === 0 ? (
              <div className="text-center py-16">
                <Package size={40} className="mx-auto text-border mb-4" />
                <p className="font-display text-xl font-light text-secondary">
                  Không có đơn hàng nào
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => {
                  const isExpanded = expandedOrder === order.id
                  const statusStep =
                    TIMELINE_STEPS[
                      order.status as keyof typeof TIMELINE_STEPS
                    ] || 0
                  const isCancelled = order.status === 'cancelled'

                  return (
                    <div key={order.id} className="border border-border">
                      {/* Order Header */}
                      <div className="p-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                          <div>
                            <p className="text-sm font-medium text-primary">
                              #{order.id}
                            </p>
                            <p className="text-xs text-secondary mt-0.5">
                              {formatDate(order.createdAt)}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                'text-xs px-3 py-1 font-medium',
                                STATUS_COLORS[order.status] ||
                                  'text-secondary bg-border/30'
                              )}
                            >
                              {STATUS_LABELS[order.status]}
                            </span>
                            <span className="font-display text-lg font-light text-primary">
                              {formatPrice(order.total)}
                            </span>
                          </div>
                        </div>

                        {/* Timeline (non-cancelled) */}
                        {!isCancelled && (
                          <div className="flex items-center mb-3">
                            {['Đặt hàng', 'Xác nhận', 'Đang giao', 'Đã giao'].map(
                              (step, idx) => {
                                const stepNum = idx + 1
                                const isCompleted = statusStep >= stepNum
                                const isCurrent = statusStep === stepNum
                                return (
                                  <div
                                    key={step}
                                    className="flex items-center flex-1"
                                  >
                                    <div className="flex flex-col items-center flex-shrink-0">
                                      <div
                                        className={cn(
                                          'w-2 h-2 transition-colors',
                                          isCompleted
                                            ? 'bg-accent'
                                            : 'bg-border'
                                        )}
                                      />
                                      <span
                                        className={cn(
                                          'text-[9px] mt-1 whitespace-nowrap',
                                          isCompleted
                                            ? 'text-primary'
                                            : 'text-secondary'
                                        )}
                                      >
                                        {step}
                                      </span>
                                    </div>
                                    {idx < 3 && (
                                      <div
                                        className={cn(
                                          'flex-1 h-px mx-1 mb-3 transition-colors',
                                          statusStep > stepNum
                                            ? 'bg-accent'
                                            : 'bg-border'
                                        )}
                                      />
                                    )}
                                  </div>
                                )
                              }
                            )}
                          </div>
                        )}

                        {/* Items Preview */}
                        <p className="text-xs text-secondary mb-2">
                          {order.items.length} sản phẩm:{' '}
                          {order.items
                            .map((i) => i.productName)
                            .join(', ')}
                        </p>

                        <button
                          onClick={() =>
                            setExpandedOrder(isExpanded ? null : order.id)
                          }
                          className="flex items-center gap-1 text-xs text-secondary hover:text-primary transition-colors"
                        >
                          {isExpanded ? 'Ẩn chi tiết' : 'Xem chi tiết'}
                          {isExpanded ? (
                            <ChevronDown size={12} />
                          ) : (
                            <ChevronRight size={12} />
                          )}
                        </button>
                      </div>

                      {/* Expanded Details */}
                      {isExpanded && (
                        <div className="border-t border-border p-4">
                          <div className="space-y-3 mb-4">
                            {order.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-4"
                              >
                                <div>
                                  <p className="text-sm font-medium text-primary">
                                    {item.productName}
                                  </p>
                                  <p className="text-xs text-secondary">
                                    {item.variantInfo} x {item.quantity}
                                  </p>
                                </div>
                                <span className="text-sm text-primary">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="border-t border-border pt-3 space-y-1.5 text-sm">
                            <div className="flex justify-between text-secondary">
                              <span>Tạm tính</span>
                              <span>{formatPrice(order.subtotal)}</span>
                            </div>
                            {order.discount > 0 && (
                              <div className="flex justify-between text-secondary">
                                <span>Giảm giá</span>
                                <span className="text-error">
                                  -{formatPrice(order.discount)}
                                </span>
                              </div>
                            )}
                            <div className="flex justify-between text-secondary">
                              <span>Vận chuyển</span>
                              <span>
                                {order.shippingFee === 0
                                  ? 'Miễn phí'
                                  : formatPrice(order.shippingFee)}
                              </span>
                            </div>
                            <div className="flex justify-between font-medium pt-2 border-t border-border">
                              <span>Tổng cộng</span>
                              <span className="font-display text-lg font-light">
                                {formatPrice(order.total)}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-secondary mt-3">
                            Thanh toán:{' '}
                            <span className="text-primary">
                              {order.paymentMethod}
                            </span>
                          </p>
                        </div>
                      )}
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
