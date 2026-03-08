'use client';
import { useState } from 'react';
import { Search, AlertTriangle } from 'lucide-react';
import { StatsCard } from '@/components/ui/StatsCard';
import { Button } from '@/components/ui/Button';
import { mockInventory } from '@/lib/adminMockData';
import { Package } from 'lucide-react';

type InventoryItem = (typeof mockInventory)[number];

export default function InventoryPage() {
  const [inventory, setInventory] = useState(mockInventory);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState(0);

  const totalSKUs = inventory.length;
  const lowStock = inventory.filter((i) => i.stock > 0 && i.stock <= 5).length;
  const outOfStock = inventory.filter((i) => i.stock === 0).length;

  const filtered = inventory.filter(
    (i) =>
      !search ||
      i.productName.toLowerCase().includes(search.toLowerCase()) ||
      i.sku.toLowerCase().includes(search.toLowerCase()) ||
      i.color.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (item: InventoryItem) => {
    setEditingId(item.id);
    setEditValue(item.stock);
  };

  const saveEdit = (id: string) => {
    setInventory((prev) =>
      prev.map((i) => (i.id === id ? { ...i, stock: editValue } : i))
    );
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  const getStockColor = (stock: number) => {
    if (stock === 0) return 'text-red-600 font-semibold';
    if (stock <= 5) return 'text-orange-500 font-semibold';
    return 'text-gray-700';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Quản lý tồn kho</h1>
        <p className="text-sm text-gray-500 mt-0.5">Theo dõi và cập nhật số lượng tồn kho</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatsCard title="Tổng SKU" value={totalSKUs.toString()} icon={Package} />
        <StatsCard
          title="Sắp hết hàng"
          value={lowStock.toString()}
          change="Tồn kho <= 5"
          positive={lowStock === 0}
          icon={AlertTriangle}
        />
        <StatsCard
          title="Hết hàng"
          value={outOfStock.toString()}
          change="Tồn kho = 0"
          positive={outOfStock === 0}
          icon={AlertTriangle}
        />
      </div>

      {/* Search */}
      <div className="bg-white border border-gray-100 p-4">
        <div className="relative max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm theo tên, SKU, màu..."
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
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500 w-16">
                Ảnh
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Sản phẩm
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                SKU
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Màu
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Size
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Tồn kho
              </th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Trạng thái
              </th>
              <th className="text-right px-4 py-3 text-xs uppercase tracking-wider text-gray-500">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <img
                    src={item.imageUrl}
                    alt={item.productName}
                    className="w-10 h-10 object-cover"
                  />
                </td>
                <td className="px-4 py-3 text-sm text-[#1C1C1A] font-medium">
                  {item.productName}
                </td>
                <td className="px-4 py-3 text-xs text-gray-500 font-mono">{item.sku}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{item.color}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{item.size}</td>
                <td className="px-4 py-3">
                  {editingId === item.id ? (
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(parseInt(e.target.value) || 0)}
                      min={0}
                      className="w-20 border border-[#1C1C1A] px-2 py-1 text-sm focus:outline-none"
                      autoFocus
                    />
                  ) : (
                    <span className={`text-sm ${getStockColor(item.stock)}`}>{item.stock}</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {item.stock === 0 ? (
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1">Hết hàng</span>
                  ) : item.stock <= 5 ? (
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1">
                      Sắp hết
                    </span>
                  ) : (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1">Còn hàng</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  {editingId === item.id ? (
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" onClick={() => saveEdit(item.id)}>
                        Lưu
                      </Button>
                      <Button size="sm" variant="ghost" onClick={cancelEdit}>
                        Hủy
                      </Button>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => startEdit(item)}>
                      Sửa
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">Không tìm thấy kết quả.</div>
        )}
      </div>
    </div>
  );
}
