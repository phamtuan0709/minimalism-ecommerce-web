'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { mockProducts } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Product } from '@/types';

const statusMap = {
  ACTIVE: { variant: 'active' as const, label: 'Đang bán' },
  INACTIVE: { variant: 'inactive' as const, label: 'Vô hiệu' },
  DRAFT: { variant: 'inactive' as const, label: 'Bản nháp' },
};

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [products, setProducts] = useState<Product[]>(mockProducts);

  const categories = Array.from(new Set(mockProducts.map((p) => p.category.name)));

  const filtered = products.filter((p) => {
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    const matchCat = !categoryFilter || p.category.name === categoryFilter;
    const matchStatus = !statusFilter || p.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const handleDelete = (id: string) => {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[#1C1C1A]">Sản phẩm</h1>
          <p className="text-sm text-gray-500 mt-0.5">{filtered.length} sản phẩm</p>
        </div>
        <Link href="/products/new">
          <Button>
            <Plus size={14} className="mr-2" />
            Thêm sản phẩm
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-100 p-4 flex gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm sản phẩm..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 focus:outline-none focus:border-[#1C1C1A]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-[#1C1C1A] bg-white"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-[#1C1C1A] bg-white"
        >
          <option value="">Tất cả trạng thái</option>
          <option value="ACTIVE">Đang bán</option>
          <option value="INACTIVE">Vô hiệu</option>
          <option value="DRAFT">Bản nháp</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500 w-16">
                Ảnh
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Tên sản phẩm
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Danh mục
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Giá
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Biến thể
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Trạng thái
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Ngày tạo
              </th>
              <th className="text-right px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => {
              const primaryImage = product.images.find((i) => i.isPrimary) || product.images[0];
              const status = statusMap[product.status];
              const totalStock = product.variants.reduce((s, v) => s + v.stock, 0);
              return (
                <tr
                  key={product.id}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3">
                    {primaryImage ? (
                      <img
                        src={primaryImage.url}
                        alt={primaryImage.altText || product.name}
                        className="w-12 h-12 object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                        No img
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-[#1C1C1A]">{product.name}</p>
                    <p className="text-xs text-gray-400">{product.slug}</p>
                    <div className="flex gap-1 mt-1">
                      {product.isFeatured && (
                        <span className="text-[10px] bg-[#C5A882]/20 text-[#C5A882] px-1.5 py-0.5">
                          Nổi bật
                        </span>
                      )}
                      {product.isFlashSale && (
                        <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5">
                          Flash Sale
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{product.category.name}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-[#1C1C1A]">
                      {formatPrice(product.salePrice || product.basePrice)}
                    </p>
                    {product.salePrice && (
                      <p className="text-xs text-gray-400 line-through">
                        {formatPrice(product.basePrice)}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {product.variants.length} mẫu · {totalStock} cái
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {formatDate(product.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-[#1C1C1A] transition-colors">
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">
            Không tìm thấy sản phẩm nào.
          </div>
        )}
      </div>
    </div>
  );
}
