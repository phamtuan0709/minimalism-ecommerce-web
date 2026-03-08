'use client';
import { useState } from 'react';
import { CheckCircle, XCircle, Inbox } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { mockOrders } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

export default function IncomingOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(
    mockOrders.filter((o) => o.status === 'PENDING')
  );

  const confirmOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'CONFIRMED' as OrderStatus } : o))
    );
  };

  const cancelOrder = (id: string) => {
    if (confirm('Hủy đơn hàng này?')) {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: 'CANCELLED' as OrderStatus } : o))
      );
    }
  };

  const pending = orders.filter((o) => o.status === 'PENDING');

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Đơn hàng mới</h1>
        <p className="text-sm text-gray-500 mt-0.5">{pending.length} đơn đang chờ xác nhận</p>
      </div>

      {pending.length === 0 ? (
        <div className="bg-white border border-gray-100 py-16 flex flex-col items-center gap-3 text-gray-400">
          <Inbox size={40} className="opacity-30" />
          <p className="text-sm">Không có đơn hàng mới</p>
        </div>
      ) : (
        <div className="space-y-3">
          {pending.map((order) => (
            <div key={order.id} className="bg-white border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-medium text-[#1C1C1A]">{order.id}</h3>
                    <Badge variant="pending" />
                  </div>
                  <p className="text-xs text-gray-400">{formatDate(order.createdAt)}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => confirmOrder(order.id)}>
                    <CheckCircle size={13} className="mr-1.5" />
                    Xác nhận
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => cancelOrder(order.id)}>
                    <XCircle size={13} className="mr-1.5" />
                    Hủy đơn
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Khách hàng</p>
                  <p className="font-medium">{order.customer.name}</p>
                  <p className="text-gray-500">{order.shippingPhone}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                    Địa chỉ giao
                  </p>
                  <p className="text-gray-600">{order.shippingAddress}</p>
                  <p className="text-gray-600">{order.shippingCity}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                    Thanh toán
                  </p>
                  <p className="font-medium text-[#1C1C1A]">{formatPrice(order.total)}</p>
                  <p className="text-gray-500">
                    {order.paymentMethod === 'COD'
                      ? 'Thanh toán khi nhận'
                      : order.paymentMethod === 'BANK_TRANSFER'
                      ? 'Chuyển khoản'
                      : 'MoMo'}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-3">
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">Sản phẩm</p>
                <div className="space-y-1">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>
                        {item.productName}{' '}
                        <span className="text-gray-400">({item.variantInfo})</span> x{item.quantity}
                      </span>
                      <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirmed orders in session */}
      {orders.filter((o) => o.status === 'CONFIRMED').length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-gray-500 mb-2">
            Đã xác nhận trong phiên này ({orders.filter((o) => o.status === 'CONFIRMED').length})
          </h2>
          <div className="space-y-2">
            {orders
              .filter((o) => o.status === 'CONFIRMED')
              .map((order) => (
                <div
                  key={order.id}
                  className="bg-white border border-gray-100 px-5 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">{order.id}</span>
                    <span className="text-sm text-gray-500">{order.customer.name}</span>
                    <Badge variant="confirmed" />
                  </div>
                  <span className="text-sm font-medium text-[#1C1C1A]">
                    {formatPrice(order.total)}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
