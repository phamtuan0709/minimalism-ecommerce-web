'use client';
import { useState } from 'react';
import { CheckCircle, XCircle, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { mockOrders } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Order, PaymentStatus } from '@/types';

type PaymentOrder = Order & { payment: NonNullable<Order['payment']> };

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  COD: 'Tiền mặt (COD)',
  BANK_TRANSFER: 'Chuyển khoản ngân hàng',
  MOMO: 'Ví MoMo',
};

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Chờ xác nhận',
  VERIFIED: 'Đã xác nhận',
  REJECTED: 'Từ chối',
  REFUNDED: 'Đã hoàn tiền',
};

export default function PaymentsPage() {
  const [orders, setOrders] = useState<PaymentOrder[]>(
    mockOrders.filter(
      (o): o is PaymentOrder =>
        o.paymentMethod === 'BANK_TRANSFER' &&
        !!o.payment &&
        o.payment.status === 'PENDING'
    )
  );
  const [selectedOrder, setSelectedOrder] = useState<PaymentOrder | null>(null);

  const verifyPayment = (id: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, payment: { ...o.payment, status: 'VERIFIED' as PaymentStatus } }
          : o
      )
    );
    setSelectedOrder(null);
  };

  const rejectPayment = (id: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, payment: { ...o.payment, status: 'REJECTED' as PaymentStatus } }
          : o
      )
    );
    setSelectedOrder(null);
  };

  const pending = orders.filter((o) => o.payment.status === 'PENDING');
  const processed = orders.filter(
    (o) => o.payment.status === 'VERIFIED' || o.payment.status === 'REJECTED'
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Xác nhận thanh toán</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {pending.length} đơn chờ xác nhận chuyển khoản
        </p>
      </div>

      {/* Pending payments */}
      {pending.length === 0 ? (
        <div className="bg-white border border-gray-100 py-12 text-center text-sm text-gray-400">
          Không có giao dịch nào cần xác nhận.
        </div>
      ) : (
        <div className="bg-white border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
              Chờ xác nhận ({pending.length})
            </h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                  Mã đơn
                </th>
                <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                  Khách hàng
                </th>
                <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                  Ngày đặt
                </th>
                <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                  Số tiền
                </th>
                <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                  Phương thức
                </th>
                <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {pending.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-3 text-sm font-medium text-[#1C1C1A]">{order.id}</td>
                  <td className="px-6 py-3">
                    <p className="text-sm font-medium text-gray-700">{order.customer.name}</p>
                    <p className="text-xs text-gray-400">{order.customer.email}</p>
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-500">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-6 py-3 text-sm font-semibold text-[#1C1C1A]">
                    {formatPrice(order.payment.amount)}
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-600">
                    {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {order.payment.evidence && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye size={13} className="mr-1.5" />
                          Xem BB
                        </Button>
                      )}
                      <Button size="sm" onClick={() => verifyPayment(order.id)}>
                        <CheckCircle size={13} className="mr-1.5" />
                        Duyệt
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => rejectPayment(order.id)}>
                        <XCircle size={13} className="mr-1.5" />
                        Từ chối
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Processed */}
      {processed.length > 0 && (
        <div className="bg-white border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
              Đã xử lý trong phiên ({processed.length})
            </h2>
          </div>
          <table className="w-full">
            <tbody>
              {processed.map((order) => (
                <tr key={order.id} className="border-b border-gray-50">
                  <td className="px-6 py-3 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{order.customer.name}</td>
                  <td className="px-6 py-3 text-sm font-medium">
                    {formatPrice(order.payment.amount)}
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`text-xs px-2 py-1 font-medium ${
                        order.payment.status === 'VERIFIED'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {PAYMENT_STATUS_LABELS[order.payment.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Evidence Modal */}
      <Modal
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title="Bằng chứng thanh toán"
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Mã đơn:</span>
                <span className="font-medium">{selectedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Khách hàng:</span>
                <span className="font-medium">{selectedOrder.customer.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Số tiền:</span>
                <span className="font-semibold text-[#1C1C1A]">
                  {formatPrice(selectedOrder.payment.amount)}
                </span>
              </div>
            </div>
            {selectedOrder.payment.evidence && (
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                  Ảnh bằng chứng
                </p>
                <img
                  src={selectedOrder.payment.evidence}
                  alt="Payment evidence"
                  className="w-full border border-gray-100"
                />
              </div>
            )}
            <div className="flex gap-3 pt-2">
              <Button className="flex-1" onClick={() => verifyPayment(selectedOrder.id)}>
                <CheckCircle size={14} className="mr-2" />
                Xác nhận thanh toán
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                onClick={() => rejectPayment(selectedOrder.id)}
              >
                <XCircle size={14} className="mr-2" />
                Từ chối
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
