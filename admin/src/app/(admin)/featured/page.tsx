'use client';
import { useState } from 'react';
import { Search, Star, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { mockProducts } from '@/lib/adminMockData';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

export default function FeaturedPage() {
  const [featured, setFeatured] = useState<Product[]>(
    mockProducts.filter((p) => p.isFeatured)
  );
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  const handleSearch = (q: string) => {
    setSearch(q);
    if (!q) {
      setSearchResults([]);
      return;
    }
    const results = mockProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q.toLowerCase()) &&
        !featured.some((f) => f.id === p.id)
    );
    setSearchResults(results);
  };

  const addFeatured = (product: Product) => {
    setFeatured((prev) => [...prev, { ...product, isFeatured: true }]);
    setSearchResults((prev) => prev.filter((p) => p.id !== product.id));
    setSearch('');
  };

  const removeFeatured = (id: string) => {
    setFeatured((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Sản phẩm nổi bật</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Quản lý sản phẩm hiển thị nổi bật trên trang chủ
        </p>
      </div>

      {/* Search to add */}
      <div className="bg-white border border-gray-100 p-5">
        <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-3">
          Thêm sản phẩm nổi bật
        </h2>
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm tên sản phẩm..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 focus:outline-none focus:border-[#1C1C1A]"
          />
        </div>
        {searchResults.length > 0 && (
          <div className="mt-2 border border-gray-200 max-h-48 overflow-y-auto">
            {searchResults.map((p) => {
              const img = p.images.find((i) => i.isPrimary) || p.images[0];
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                  onClick={() => addFeatured(p)}
                >
                  {img && (
                    <img src={img.url} alt={p.name} className="w-10 h-10 object-cover" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-gray-400">{formatPrice(p.basePrice)}</p>
                  </div>
                  <button className="text-xs text-[#C5A882] font-medium hover:underline">
                    Thêm
                  </button>
                </div>
              );
            })}
          </div>
        )}
        {search && searchResults.length === 0 && (
          <p className="text-sm text-gray-400 mt-2">Không tìm thấy sản phẩm phù hợp.</p>
        )}
      </div>

      {/* Featured list */}
      <div className="bg-white border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Danh sách nổi bật ({featured.length})
          </h2>
        </div>
        {featured.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            <Star size={32} className="mx-auto mb-3 opacity-20" />
            Chưa có sản phẩm nổi bật nào
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {featured.map((product) => {
              const img = product.images.find((i) => i.isPrimary) || product.images[0];
              return (
                <div key={product.id} className="flex items-center gap-4 px-6 py-4">
                  {img ? (
                    <img src={img.url} alt={product.name} className="w-16 h-16 object-cover" />
                  ) : (
                    <div className="w-16 h-16 bg-gray-100" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#1C1C1A] text-sm">{product.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{product.category.name}</p>
                    <p className="text-sm font-medium text-[#C5A882] mt-1">
                      {formatPrice(product.salePrice || product.basePrice)}
                      {product.salePrice && (
                        <span className="text-gray-400 line-through ml-2 text-xs">
                          {formatPrice(product.basePrice)}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-[#C5A882]/20 text-[#C5A882] px-2 py-1">
                      Nổi bật
                    </span>
                    <button
                      onClick={() => removeFeatured(product.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                      title="Xóa khỏi nổi bật"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
