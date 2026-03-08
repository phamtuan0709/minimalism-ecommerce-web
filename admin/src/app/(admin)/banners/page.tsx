'use client';
import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Toggle } from '@/components/ui/Toggle';
import { mockBanners } from '@/lib/adminMockData';
import { formatDate } from '@/lib/utils';
import type { Banner } from '@/types';

interface BannerForm {
  title: string;
  imageUrl: string;
  linkUrl: string;
  position: string;
  isActive: boolean;
}

const emptyForm: BannerForm = {
  title: '',
  imageUrl: '',
  linkUrl: '',
  position: '1',
  isActive: true,
};

export default function BannersPage() {
  const [banners, setBanners] = useState<Banner[]>(mockBanners);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BannerForm>(emptyForm);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, position: (banners.length + 1).toString() });
    setModalOpen(true);
  };

  const openEdit = (b: Banner) => {
    setEditingId(b.id);
    setForm({
      title: b.title,
      imageUrl: b.imageUrl,
      linkUrl: b.linkUrl || '',
      position: b.position.toString(),
      isActive: b.isActive,
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    const newBanner: Banner = {
      id: editingId || `b${Date.now()}`,
      title: form.title,
      imageUrl: form.imageUrl,
      linkUrl: form.linkUrl || undefined,
      position: parseInt(form.position) || 1,
      isActive: form.isActive,
      createdAt: editingId
        ? (banners.find((b) => b.id === editingId)?.createdAt || new Date().toISOString())
        : new Date().toISOString(),
    };

    if (editingId) {
      setBanners((prev) => prev.map((b) => (b.id === editingId ? newBanner : b)));
    } else {
      setBanners((prev) => [...prev, newBanner].sort((a, b) => a.position - b.position));
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Xóa banner này?')) {
      setBanners((prev) => prev.filter((b) => b.id !== id));
    }
  };

  const toggleActive = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const sorted = [...banners].sort((a, b) => a.position - b.position);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[#1C1C1A]">Banner</h1>
          <p className="text-sm text-gray-500 mt-0.5">{banners.length} banner</p>
        </div>
        <Button onClick={openCreate}>
          <Plus size={14} className="mr-2" />
          Thêm banner
        </Button>
      </div>

      <div className="space-y-3">
        {sorted.map((banner) => (
          <div key={banner.id} className="bg-white border border-gray-100 p-4 flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-sm font-medium text-gray-400 border border-gray-200">
              {banner.position}
            </div>
            <div className="flex-shrink-0">
              <img
                src={banner.imageUrl}
                alt={banner.title}
                className="h-20 w-40 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://via.placeholder.com/160x80?text=No+Image';
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-[#1C1C1A] text-sm">{banner.title}</h3>
              {banner.linkUrl && (
                <p className="text-xs text-[#C5A882] mt-0.5 truncate">{banner.linkUrl}</p>
              )}
              <p className="text-xs text-gray-400 mt-1">Tạo {formatDate(banner.createdAt)}</p>
            </div>
            <div className="flex items-center gap-4">
              <Toggle checked={banner.isActive} onChange={() => toggleActive(banner.id)} />
              <button
                onClick={() => openEdit(banner)}
                className="p-1.5 text-gray-400 hover:text-[#1C1C1A] transition-colors"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => handleDelete(banner.id)}
                className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Sửa banner' : 'Thêm banner mới'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Tiêu đề *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              placeholder="Summer Collection 2025"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              URL ảnh *
            </label>
            <input
              type="url"
              value={form.imageUrl}
              onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              placeholder="https://images.unsplash.com/..."
            />
            {form.imageUrl && (
              <img
                src={form.imageUrl}
                alt="Preview"
                className="mt-2 h-24 w-full object-cover border border-gray-100"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              URL liên kết
            </label>
            <input
              type="text"
              value={form.linkUrl}
              onChange={(e) => setForm((f) => ({ ...f, linkUrl: e.target.value }))}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              placeholder="/collections/summer-2025"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Vị trí
            </label>
            <input
              type="number"
              value={form.position}
              onChange={(e) => setForm((f) => ({ ...f, position: e.target.value }))}
              min={1}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
            />
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-700">Hiển thị</span>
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
              {editingId ? 'Lưu thay đổi' : 'Thêm banner'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
