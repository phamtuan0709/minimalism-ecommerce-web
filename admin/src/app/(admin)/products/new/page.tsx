'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Toggle } from '@/components/ui/Toggle';
import { slugify } from '@/lib/utils';

interface VariantRow {
  id: string;
  color: string;
  size: string;
  sku: string;
  stock: number;
}

const CATEGORIES = [
  { id: 'cat1', name: 'Áo' },
  { id: 'cat2', name: 'Quần' },
  { id: 'cat3', name: 'Váy' },
  { id: 'cat4', name: 'Set đồ' },
  { id: 'cat5', name: 'Phụ kiện' },
];

export default function NewProductPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [material, setMaterial] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [status, setStatus] = useState<'ACTIVE' | 'INACTIVE' | 'DRAFT'>('DRAFT');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isFlashSale, setIsFlashSale] = useState(false);
  const [imageUrls, setImageUrls] = useState(['', '', '', '']);
  const [variants, setVariants] = useState<VariantRow[]>([
    { id: '1', color: '', size: '', sku: '', stock: 0 },
  ]);
  const [saving, setSaving] = useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(slugify(val));
  };

  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      { id: Date.now().toString(), color: '', size: '', sku: '', stock: 0 },
    ]);
  };

  const removeVariant = (id: string) => {
    setVariants((prev) => prev.filter((v) => v.id !== id));
  };

  const updateVariant = (id: string, field: keyof VariantRow, value: string | number) => {
    setVariants((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value } : v))
    );
  };

  const updateImageUrl = (index: number, value: string) => {
    setImageUrls((prev) => prev.map((url, i) => (i === index ? value : url)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    alert('Sản phẩm đã được tạo thành công! (Mock)');
    router.push('/products');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[#1C1C1A]">Thêm sản phẩm mới</h1>
          <p className="text-sm text-gray-500 mt-0.5">Điền đầy đủ thông tin sản phẩm</p>
        </div>
        <Button variant="ghost" onClick={() => router.back()}>
          Hủy
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Thông tin cơ bản
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Tên sản phẩm *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="VD: Áo Linen Trắng Cổ Tròn"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Slug (tự động)
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] bg-gray-50"
                placeholder="ao-linen-trang-co-tron"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Mô tả
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] resize-none"
              placeholder="Mô tả sản phẩm..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Chất liệu
              </label>
              <input
                type="text"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="VD: Linen 100%"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Danh mục *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] bg-white"
              >
                <option value="">Chọn danh mục</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">Giá bán</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Giá gốc (VND) *
              </label>
              <input
                type="number"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
                required
                min={0}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="650000"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Giá sale (VND)
              </label>
              <input
                type="number"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                min={0}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="520000"
              />
            </div>
          </div>
        </div>

        {/* Status & Flags */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Trạng thái & Cài đặt
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Trạng thái
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'ACTIVE' | 'INACTIVE' | 'DRAFT')}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] bg-white"
              >
                <option value="DRAFT">Bản nháp</option>
                <option value="ACTIVE">Đang bán</option>
                <option value="INACTIVE">Vô hiệu</option>
              </select>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-gray-700">Nổi bật</p>
                <p className="text-xs text-gray-400">Hiển thị trên trang chủ</p>
              </div>
              <Toggle checked={isFeatured} onChange={setIsFeatured} />
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-gray-700">Flash Sale</p>
                <p className="text-xs text-gray-400">Sản phẩm flash sale</p>
              </div>
              <Toggle checked={isFlashSale} onChange={setIsFlashSale} />
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Ảnh sản phẩm
          </h2>
          <p className="text-xs text-gray-400">Nhập URL ảnh. Ảnh đầu tiên sẽ là ảnh chính.</p>
          <div className="grid grid-cols-2 gap-3">
            {imageUrls.map((url, idx) => (
              <div key={idx}>
                <label className="block text-xs text-gray-500 mb-1">
                  Ảnh {idx + 1} {idx === 0 && '(chính)'}
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => updateImageUrl(idx, e.target.value)}
                  className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                  placeholder="https://images.unsplash.com/..."
                />
                {url && (
                  <img
                    src={url}
                    alt={`Preview ${idx + 1}`}
                    className="mt-2 h-20 w-20 object-cover border border-gray-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Variants */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
              Biến thể sản phẩm
            </h2>
            <Button type="button" variant="outline" size="sm" onClick={addVariant}>
              <Plus size={12} className="mr-1.5" />
              Thêm biến thể
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 px-3 text-xs uppercase tracking-wider text-gray-500">
                    Màu
                  </th>
                  <th className="text-left py-2 px-3 text-xs uppercase tracking-wider text-gray-500">
                    Size
                  </th>
                  <th className="text-left py-2 px-3 text-xs uppercase tracking-wider text-gray-500">
                    SKU
                  </th>
                  <th className="text-left py-2 px-3 text-xs uppercase tracking-wider text-gray-500">
                    Tồn kho
                  </th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {variants.map((v) => (
                  <tr key={v.id} className="border-b border-gray-50">
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={v.color}
                        onChange={(e) => updateVariant(v.id, 'color', e.target.value)}
                        className="w-full border border-gray-200 px-2 py-1.5 text-sm focus:outline-none focus:border-[#1C1C1A]"
                        placeholder="Trắng"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <select
                        value={v.size}
                        onChange={(e) => updateVariant(v.id, 'size', e.target.value)}
                        className="w-full border border-gray-200 px-2 py-1.5 text-sm focus:outline-none focus:border-[#1C1C1A] bg-white"
                      >
                        <option value="">Chọn</option>
                        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={v.sku}
                        onChange={(e) => updateVariant(v.id, 'sku', e.target.value)}
                        className="w-full border border-gray-200 px-2 py-1.5 text-sm focus:outline-none focus:border-[#1C1C1A]"
                        placeholder="SKU-001"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="number"
                        value={v.stock}
                        onChange={(e) => updateVariant(v.id, 'stock', parseInt(e.target.value) || 0)}
                        min={0}
                        className="w-full border border-gray-200 px-2 py-1.5 text-sm focus:outline-none focus:border-[#1C1C1A]"
                      />
                    </td>
                    <td className="py-2 px-3">
                      {variants.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeVariant(v.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3 justify-end">
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            Hủy
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Đang lưu...' : 'Lưu sản phẩm'}
          </Button>
        </div>
      </form>
    </div>
  );
}
