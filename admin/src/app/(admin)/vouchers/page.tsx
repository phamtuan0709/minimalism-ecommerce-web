'use client';
import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Toggle } from '@/components/ui/Toggle';
import { mockVouchers } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Voucher } from '@/types';

interface VoucherForm {
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: string;
  minOrder: string;
  maxUses: string;
  isActive: boolean;
  expiresAt: string;
}

const emptyForm: VoucherForm = {
  code: '',
  type: 'PERCENTAGE',
  value: '',
  minOrder: '',
  maxUses: '',
  isActive: true,
  expiresAt: '',
};

export default function VouchersPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>(mockVouchers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<VoucherForm>(emptyForm);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (v: Voucher) => {
    setEditingId(v.id);
    setForm({
      code: v.code,
      type: v.type,
      value: v.value.toString(),
      minOrder: v.minOrder?.toString() || '',
      maxUses: v.maxUses?.toString() || '',
      isActive: v.isActive,
      expiresAt: v.expiresAt ? v.expiresAt.split('T')[0] : '',
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    const newVoucher: Voucher = {
      id: editingId || `v${Date.now()}`,
      code: form.code.toUpperCase(),
      type: form.type,
      value: parseFloat(form.value) || 0,
      minOrder: form.minOrder ? parseFloat(form.minOrder) : undefined,
      maxUses: form.maxUses ? parseInt(form.maxUses) : undefined,
      usedCount: editingId ? (vouchers.find((v) => v.id === editingId)?.usedCount || 0) : 0,
      isActive: form.isActive,
      expiresAt: form.expiresAt ? `${form.expiresAt}T23:59:59Z` : undefined,
      createdAt: editingId
        ? (vouchers.find((v) => v.id === editingId)?.createdAt || new Date().toISOString())
        : new Date().toISOString(),
    };

    if (editingId) {
      setVouchers((prev) => prev.map((v) => (v.id === editingId ? newVoucher : v)));
    } else {
      setVouchers((prev) => [newVoucher, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Xóa voucher này?')) {
      setVouchers((prev) => prev.filter((v) => v.id !== id));
    }
  };

  const toggleActive = (id: string) => {
    setVouchers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, isActive: !v.isActive } : v))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[#1C1C1A]">Voucher</h1>
          <p className="text-sm text-gray-500 mt-0.5">{vouchers.length} voucher</p>
        </div>
        <Button onClick={openCreate}>
          <Plus size={14} className="mr-2" />
          Tạo voucher
        </Button>
      </div>

      <div className="bg-white border border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Mã voucher
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Loại & Giá trị
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Đơn tối thiểu
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Lượt dùng
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Hết hạn
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Kích hoạt
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {vouchers.map((v) => (
              <tr
                key={v.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-3">
                  <span className="font-mono text-sm font-medium text-[#1C1C1A] bg-[#F5F5F3] px-2 py-1">
                    {v.code}
                  </span>
                </td>
                <td className="px-6 py-3 text-sm text-gray-700">
                  {v.type === 'PERCENTAGE'
                    ? `Giảm ${v.value}%`
                    : `Giảm ${formatPrice(v.value)}`}
                </td>
                <td className="px-6 py-3 text-sm text-gray-600">
                  {v.minOrder ? formatPrice(v.minOrder) : '—'}
                </td>
                <td className="px-6 py-3 text-sm text-gray-600">
                  {v.usedCount}
                  {v.maxUses ? ` / ${v.maxUses}` : ''}
                </td>
                <td className="px-6 py-3 text-sm text-gray-500">
                  {v.expiresAt ? formatDate(v.expiresAt) : '—'}
                </td>
                <td className="px-6 py-3">
                  <Toggle checked={v.isActive} onChange={() => toggleActive(v.id)} />
                </td>
                <td className="px-6 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEdit(v)}
                      className="p-1.5 text-gray-400 hover:text-[#1C1C1A] transition-colors"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(v.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Sửa voucher' : 'Tạo voucher mới'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Mã voucher *
            </label>
            <input
              type="text"
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] font-mono"
              placeholder="SUMMER50K"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Loại giảm giá
              </label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({ ...f, type: e.target.value as 'PERCENTAGE' | 'FIXED' }))
                }
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] bg-white"
              >
                <option value="PERCENTAGE">Phần trăm (%)</option>
                <option value="FIXED">Số tiền cố định</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Giá trị *
              </label>
              <input
                type="number"
                value={form.value}
                onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
                min={0}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder={form.type === 'PERCENTAGE' ? '10' : '50000'}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Đơn tối thiểu (VND)
              </label>
              <input
                type="number"
                value={form.minOrder}
                onChange={(e) => setForm((f) => ({ ...f, minOrder: e.target.value }))}
                min={0}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="300000"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Giới hạn lượt dùng
              </label>
              <input
                type="number"
                value={form.maxUses}
                onChange={(e) => setForm((f) => ({ ...f, maxUses: e.target.value }))}
                min={0}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="Không giới hạn"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Ngày hết hạn
            </label>
            <input
              type="date"
              value={form.expiresAt}
              onChange={(e) => setForm((f) => ({ ...f, expiresAt: e.target.value }))}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
            />
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-700">Kích hoạt voucher</span>
            <Toggle
              checked={form.isActive}
              onChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={() => setModalOpen(false)}>
              Hủy
            </Button>
            <Button className="flex-1" onClick={handleSave}>
              {editingId ? 'Lưu thay đổi' : 'Tạo voucher'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
