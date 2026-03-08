'use client';
import { useState } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { mockOrders } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

type StatusTab = 'ALL' | OrderStatus;

const STATUS_TABS: { key: StatusTab; label: string }[] = [
  { key: 'ALL', label: 'Tất cả' },
  { key: 'PENDING', label: 'Chờ xác nhận' },
  { key: 'CONFIRMED', label: 'Đã xác nhận' },
  { key: 'PREPARING', label: 'Đang đóng gói' },
  { key: 'SHIPPING', label: 'Đang giao' },
  { key: 'DELIVERED', label: 'Đã giao' },
  { key: 'CANCELLED', label: 'Đã hủy' },
  { key: 'RETURNED', label: 'Hoàn trả' },
];

const statusVariantMap: Record<OrderStatus, 'pending' | 'confirmed' | 'preparing' | 'shipping' | 'delivered' | 'cancelled' | 'returned'> = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  RETURNED: 'returned',
};

const PAYMENT_LABELS: Record<string, string> = {
  COD: 'COD',
  BANK_TRANSFER: 'Chuyển khoản',
  MOMO: 'MoMo',
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<StatusTab>('ALL');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = mockOrders.filter((o) => {
    const matchTab = activeTab === 'ALL' || o.status === activeTab;
    const matchSearch =
      !search ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.shippingPhone.includes(search);
    return matchTab && matchSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Quản lý đơn hàng</h1>
        <p className="text-sm text-gray-500 mt-0.5">{mockOrders.length} đơn hàng</p>
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {STATUS_TABS.map((tab) => {
          const count =
            tab.key === 'ALL'
              ? mockOrders.length
              : mockOrders.filter((o) => o.status === tab.key).length;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-xs whitespace-nowrap font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-[#1C1C1A] text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400'
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="bg-white border border-gray-100 p-4">
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm theo mã đơn, tên, SĐT..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 focus:outline-none focus:border-[#1C1C1A]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500 w-8"></th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Mã đơn
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Khách hàng
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Ngày đặt
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Thanh toán
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Tổng tiền
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Trạng thái
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <>
                <tr
                  key={order.id}
                  onClick={() => toggleExpand(order.id)}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 text-gray-400">
                    {expandedId === order.id ? (
                      <ChevronUp size={14} />
                    ) : (
                      <ChevronDown size={14} />
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-[#1C1C1A]">{order.id}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-gray-700">{order.customer.name}</p>
                    <p className="text-xs text-gray-400">{order.shippingPhone}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {PAYMENT_LABELS[order.paymentMethod]}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-[#1C1C1A]">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariantMap[order.status]} />
                  </td>
                </tr>
                {expandedId === order.id && (
                  <tr key={`${order.id}-detail`} className="bg-[#F5F5F3]/50">
                    <td colSpan={7} className="px-8 py-4">
                      <div className="grid grid-cols-2 gap-6">
                        {/* Order items */}
                        <div>
                          <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                            Sản phẩm
                          </p>
                          <div className="space-y-2">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex justify-between text-sm">
                                <div>
                                  <span className="font-medium">{item.productName}</span>
                                  <span className="text-gray-400 ml-2 text-xs">
                                    {item.variantInfo}
                                  </span>
                                  <span className="text-gray-500 ml-2">x{item.quantity}</span>
                                </div>
                                <span className="font-medium">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="border-t border-gray-200 mt-3 pt-2 space-y-1 text-sm">
                            <div className="flex justify-between text-gray-500">
                              <span>Tạm tính</span>
                              <span>{formatPrice(order.subtotal)}</span>
                            </div>
                            {order.discount > 0 && (
                              <div className="flex justify-between text-green-600">
                                <span>Giảm giá</span>
                                <span>-{formatPrice(order.discount)}</span>
                              </div>
                            )}
                            <div className="flex justify-between text-gray-500">
                              <span>Phí ship</span>
                              <span>
                                {order.shippingFee > 0
                                  ? formatPrice(order.shippingFee)
                                  : 'Miễn phí'}
                              </span>
                            </div>
                            <div className="flex justify-between font-semibold text-[#1C1C1A] pt-1 border-t border-gray-200">
                              <span>Tổng cộng</span>
                              <span>{formatPrice(order.total)}</span>
                            </div>
                          </div>
                        </div>
                        {/* Shipping info */}
                        <div>
                          <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                            Thông tin giao hàng
                          </p>
                          <div className="space-y-1 text-sm">
                            <p className="font-medium">{order.shippingName}</p>
                            <p className="text-gray-600">{order.shippingPhone}</p>
                            <p className="text-gray-600">{order.shippingAddress}</p>
                            <p className="text-gray-600">{order.shippingCity}</p>
                          </div>
                          {order.note && (
                            <div className="mt-3">
                              <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                                Ghi chú
                              </p>
                              <p className="text-sm text-gray-600 italic">{order.note}</p>
                            </div>
                          )}
                          {order.payment && (
                            <div className="mt-3">
                              <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                                Thanh toán
                              </p>
                              <p className="text-sm">
                                Trạng thái:{' '}
                                <span className="font-medium">{order.payment.status}</span>
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">Không có đơn hàng nào.</div>
        )}
      </div>
    </div>
  );
}
