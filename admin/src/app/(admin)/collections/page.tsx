'use client';
import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Toggle } from '@/components/ui/Toggle';
import { mockCollections } from '@/lib/adminMockData';
import { formatDate, slugify } from '@/lib/utils';
import type { Collection } from '@/types';

interface CollectionForm {
  name: string;
  slug: string;
  imageUrl: string;
  description: string;
  isActive: boolean;
  sortOrder: string;
}

const emptyForm: CollectionForm = {
  name: '',
  slug: '',
  imageUrl: '',
  description: '',
  isActive: true,
  sortOrder: '1',
};

export default function CollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>(mockCollections);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CollectionForm>(emptyForm);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, sortOrder: (collections.length + 1).toString() });
    setModalOpen(true);
  };

  const openEdit = (c: Collection) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      slug: c.slug,
      imageUrl: c.imageUrl || '',
      description: c.description || '',
      isActive: c.isActive,
      sortOrder: c.sortOrder.toString(),
    });
    setModalOpen(true);
  };

  const handleNameChange = (val: string) => {
    setForm((f) => ({ ...f, name: val, slug: slugify(val) }));
  };

  const handleSave = () => {
    const newCol: Collection = {
      id: editingId || `col${Date.now()}`,
      name: form.name,
      slug: form.slug,
      imageUrl: form.imageUrl || undefined,
      description: form.description || undefined,
      isActive: form.isActive,
      sortOrder: parseInt(form.sortOrder) || 1,
      createdAt: editingId
        ? (collections.find((c) => c.id === editingId)?.createdAt || new Date().toISOString())
        : new Date().toISOString(),
    };

    if (editingId) {
      setCollections((prev) => prev.map((c) => (c.id === editingId ? newCol : c)));
    } else {
      setCollections((prev) => [...prev, newCol].sort((a, b) => a.sortOrder - b.sortOrder));
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Xóa bộ sưu tập này?')) {
      setCollections((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const toggleActive = (id: string) => {
    setCollections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[#1C1C1A]">Bộ sưu tập</h1>
          <p className="text-sm text-gray-500 mt-0.5">{collections.length} bộ sưu tập</p>
        </div>
        <Button onClick={openCreate}>
          <Plus size={14} className="mr-2" />
          Tạo bộ sưu tập
        </Button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-4">
        {collections
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((col) => (
            <div key={col.id} className="bg-white border border-gray-100 overflow-hidden">
              {col.imageUrl ? (
                <img
                  src={col.imageUrl}
                  alt={col.name}
                  className="w-full h-36 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://via.placeholder.com/400x200?text=No+Image';
                  }}
                />
              ) : (
                <div className="w-full h-36 bg-[#F5F5F3] flex items-center justify-center text-gray-300 text-sm">
                  No image
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-[#1C1C1A] text-sm">{col.name}</h3>
                    <p className="text-xs text-gray-400 font-mono">{col.slug}</p>
                  </div>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 ${
                      col.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {col.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                {col.description && (
                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">{col.description}</p>
                )}
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>#{col.sortOrder}</span>
                  <span>{formatDate(col.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                  <Toggle
                    checked={col.isActive}
                    onChange={() => toggleActive(col.id)}
                  />
                  <span className="text-xs text-gray-500 flex-1">
                    {col.isActive ? 'Đang hiển thị' : 'Đã ẩn'}
                  </span>
                  <button
                    onClick={() => openEdit(col)}
                    className="p-1.5 text-gray-400 hover:text-[#1C1C1A] transition-colors"
                  >
                    <Edit size={13} />
                  </button>
                  <button
                    onClick={() => handleDelete(col.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Sửa bộ sưu tập' : 'Tạo bộ sưu tập mới'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Tên bộ sưu tập *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              placeholder="Summer Essentials"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Slug
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] font-mono bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              URL ảnh bìa
            </label>
            <input
              type="url"
              value={form.imageUrl}
              onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              placeholder="https://images.unsplash.com/..."
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Mô tả
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={2}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Thứ tự
              </label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((f) => ({ ...f, sortOrder: e.target.value }))}
                min={1}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              />
            </div>
            <div className="flex items-end pb-2">
              <div className="flex items-center justify-between w-full">
                <span className="text-sm text-gray-700">Hiển thị</span>
                <Toggle
                  checked={form.isActive}
                  onChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
                />
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={() => setModalOpen(false)}>
              Hủy
            </Button>
            <Button className="flex-1" onClick={handleSave}>
              {editingId ? 'Lưu thay đổi' : 'Tạo bộ sưu tập'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
