'use client';
import { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { mockRMAs } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { RMA } from '@/types';

type RMAStatus = RMA['status'];
type TabKey = 'ALL' | RMAStatus;

const STATUS_TABS: { key: TabKey; label: string }[] = [
  { key: 'ALL', label: 'Tất cả' },
  { key: 'PENDING', label: 'Chờ xử lý' },
  { key: 'APPROVED', label: 'Đã chấp nhận' },
  { key: 'REJECTED', label: 'Từ chối' },
  { key: 'COMPLETED', label: 'Hoàn thành' },
];

const STATUS_STYLES: Record<RMAStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  APPROVED: 'bg-blue-100 text-blue-800',
  REJECTED: 'bg-red-100 text-red-800',
  COMPLETED: 'bg-green-100 text-green-800',
};

const STATUS_LABELS: Record<RMAStatus, string> = {
  PENDING: 'Chờ xử lý',
  APPROVED: 'Đã chấp nhận',
  REJECTED: 'Từ chối',
  COMPLETED: 'Hoàn thành',
};

export default function ReturnsPage() {
  const [rmas, setRmas] = useState<RMA[]>(mockRMAs);
  const [activeTab, setActiveTab] = useState<TabKey>('ALL');
  const [selectedRMA, setSelectedRMA] = useState<RMA | null>(null);
  const [adminNote, setAdminNote] = useState('');

  const filtered = rmas.filter((r) => activeTab === 'ALL' || r.status === activeTab);

  const handleAction = (id: string, action: 'APPROVED' | 'REJECTED' | 'COMPLETED') => {
    setRmas((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: action, adminNote } : r))
    );
    setSelectedRMA(null);
    setAdminNote('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Quản lý hoàn trả</h1>
        <p className="text-sm text-gray-500 mt-0.5">{rmas.length} yêu cầu</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1">
        {STATUS_TABS.map((tab) => {
          const count =
            tab.key === 'ALL'
              ? rmas.length
              : rmas.filter((r) => r.status === tab.key).length;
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

      {/* Table */}
      <div className="bg-white border border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Mã yêu cầu
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Khách hàng
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Đơn hàng
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Lý do
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Ngày tạo
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Trạng thái
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((rma) => (
              <tr
                key={rma.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-3 text-sm font-medium text-[#1C1C1A] uppercase">
                  {rma.id}
                </td>
                <td className="px-6 py-3">
                  <p className="text-sm font-medium text-gray-700">{rma.customer.name}</p>
                  <p className="text-xs text-gray-400">{rma.customer.email}</p>
                </td>
                <td className="px-6 py-3">
                  <p className="text-sm font-medium">{rma.order.id}</p>
                  <p className="text-xs text-gray-400">{formatPrice(rma.order.total)}</p>
                </td>
                <td className="px-6 py-3 text-sm text-gray-600 max-w-[160px] truncate">
                  {rma.reason}
                </td>
                <td className="px-6 py-3 text-sm text-gray-500">{formatDate(rma.createdAt)}</td>
                <td className="px-6 py-3">
                  <span className={`text-xs px-2 py-1 font-medium ${STATUS_STYLES[rma.status]}`}>
                    {STATUS_LABELS[rma.status]}
                  </span>
                </td>
                <td className="px-6 py-3 text-right">
                  <Button size="sm" variant="outline" onClick={() => setSelectedRMA(rma)}>
                    Chi tiết
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">Không có yêu cầu nào.</div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal
        open={!!selectedRMA}
        onClose={() => {
          setSelectedRMA(null);
          setAdminNote('');
        }}
        title="Chi tiết yêu cầu hoàn trả"
      >
        {selectedRMA && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Khách hàng</p>
                <p className="font-medium">{selectedRMA.customer.name}</p>
                <p className="text-gray-500">{selectedRMA.customer.email}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Đơn hàng</p>
                <p className="font-medium">{selectedRMA.order.id}</p>
                <p className="text-gray-500">{formatPrice(selectedRMA.order.total)}</p>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Lý do</p>
              <p className="text-sm font-medium">{selectedRMA.reason}</p>
            </div>
            {selectedRMA.description && (
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Mô tả chi tiết</p>
                <p className="text-sm text-gray-600">{selectedRMA.description}</p>
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Trạng thái</p>
              <span className={`text-xs px-2 py-1 font-medium ${STATUS_STYLES[selectedRMA.status]}`}>
                {STATUS_LABELS[selectedRMA.status]}
              </span>
            </div>
            {selectedRMA.adminNote && (
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Ghi chú admin</p>
                <p className="text-sm text-gray-600 italic">{selectedRMA.adminNote}</p>
              </div>
            )}
            {selectedRMA.status === 'PENDING' && (
              <>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                    Ghi chú phản hồi
                  </label>
                  <textarea
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    rows={3}
                    className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] resize-none"
                    placeholder="Nhập ghi chú..."
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    className="flex-1"
                    onClick={() => handleAction(selectedRMA.id, 'APPROVED')}
                  >
                    <CheckCircle size={14} className="mr-2" />
                    Chấp nhận
                  </Button>
                  <Button
                    variant="danger"
                    className="flex-1"
                    onClick={() => handleAction(selectedRMA.id, 'REJECTED')}
                  >
                    <XCircle size={14} className="mr-2" />
                    Từ chối
                  </Button>
                </div>
              </>
            )}
            {selectedRMA.status === 'APPROVED' && (
              <Button
                className="w-full"
                onClick={() => handleAction(selectedRMA.id, 'COMPLETED')}
              >
                Đánh dấu hoàn thành
              </Button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
