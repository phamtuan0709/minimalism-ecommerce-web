'use client';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Heart } from 'lucide-react';
import { StatsCard } from '@/components/ui/StatsCard';
import { mockProducts } from '@/lib/adminMockData';
import { formatPrice } from '@/lib/utils';

// Mock wishlist data
const wishlistData = [
  { productId: 'p1', productName: 'Áo Linen Trắng Cổ Tròn', count: 89, category: 'Áo', price: 650000 },
  { productId: 'p4', productName: 'Áo Blazer Xám Nhạt', count: 74, category: 'Áo', price: 1450000 },
  { productId: 'p3', productName: 'Váy Midi Floral Nhẹ', count: 68, category: 'Váy', price: 920000 },
  { productId: 'p7', productName: 'Đầm Suông Dài Tay', count: 62, category: 'Váy', price: 1100000 },
  { productId: 'p2', productName: 'Quần Culotte Beige', count: 55, category: 'Quần', price: 780000 },
  { productId: 'p10', productName: 'Áo Knit Tay Dài', count: 48, category: 'Áo', price: 980000 },
  { productId: 'p11', productName: 'Set Đồ Bo Hai Dây', count: 43, category: 'Set đồ', price: 680000 },
  { productId: 'p9', productName: 'Quần Wide-leg Trắng', count: 38, category: 'Quần', price: 850000 },
  { productId: 'p5', productName: 'Quần Jogger Đen', count: 31, category: 'Quần', price: 550000 },
  { productId: 'p6', productName: 'Áo Crop Ribbed', count: 27, category: 'Áo', price: 380000 },
];

const totalWishlists = wishlistData.reduce((s, d) => s + d.count, 0);

// Category breakdown
const categoryBreakdown = Object.entries(
  wishlistData.reduce((acc, d) => {
    acc[d.category] = (acc[d.category] || 0) + d.count;
    return acc;
  }, {} as Record<string, number>)
).map(([category, count]) => ({ category, count })).sort((a, b) => b.count - a.count);

// Weekly trend mock
const weeklyTrend = [
  { week: 'Tuần 1', adds: 45, removes: 12 },
  { week: 'Tuần 2', adds: 62, removes: 18 },
  { week: 'Tuần 3', adds: 58, removes: 15 },
  { week: 'Tuần 4', adds: 78, removes: 22 },
];

export default function WishlistReportPage() {
  const topProduct = wishlistData[0];
  const conversionRate = 23.5; // mock conversion %

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Báo cáo Wishlist</h1>
        <p className="text-sm text-gray-500 mt-0.5">Phân tích sản phẩm được yêu thích</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatsCard
          title="Tổng lượt thêm vào yêu thích"
          value={totalWishlists.toString()}
          change="+12.4% so với tháng trước"
          positive
          icon={Heart}
        />
        <StatsCard
          title="Sản phẩm được yêu thích nhất"
          value={topProduct.productName.split(' ').slice(0, 2).join(' ')}
          change={`${topProduct.count} lượt`}
          positive
          icon={Heart}
        />
        <StatsCard
          title="Tỷ lệ chuyển đổi wishlist"
          value={`${conversionRate}%`}
          change="Wishlist → Mua hàng"
          positive
          icon={Heart}
        />
      </div>

      {/* Bar Chart - Top products */}
      <div className="bg-white border border-gray-100 p-6">
        <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
          Top sản phẩm được thêm vào wishlist
        </h2>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={wishlistData.slice(0, 8)}
            layout="vertical"
            margin={{ top: 0, right: 30, left: 20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#6b7280' }} />
            <YAxis
              type="category"
              dataKey="productName"
              tick={{ fontSize: 11, fill: '#6b7280' }}
              width={160}
              tickFormatter={(v: string) =>
                v.length > 20 ? v.substring(0, 20) + '...' : v
              }
            />
            <Tooltip
              formatter={(value: number) => [value, 'Lượt yêu thích']}
              contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }}
            />
            <Bar dataKey="count" fill="#C5A882" radius={[0, 2, 2, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category & Weekly charts */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
            Theo danh mục
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryBreakdown} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#6b7280' }} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
              <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="count" fill="#1C1C1A" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
            Xu hướng theo tuần (Tháng 7)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyTrend} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#6b7280' }} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
              <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="adds" fill="#1C1C1A" name="Thêm" radius={[2, 2, 0, 0]} />
              <Bar dataKey="removes" fill="#C5A882" name="Bỏ" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Chi tiết theo sản phẩm
          </h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500 w-10">
                #
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Sản phẩm
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Danh mục
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Giá
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Lượt yêu thích
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                % Tổng
              </th>
            </tr>
          </thead>
          <tbody>
            {wishlistData.map((item, i) => {
              const pct = ((item.count / totalWishlists) * 100).toFixed(1);
              return (
                <tr
                  key={item.productId}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-3 text-sm text-gray-400">{i + 1}</td>
                  <td className="px-6 py-3 text-sm font-medium text-[#1C1C1A]">
                    {item.productName}
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-600">{item.category}</td>
                  <td className="px-6 py-3 text-sm text-right text-gray-600">
                    {formatPrice(item.price)}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div
                        className="h-2 bg-[#C5A882] rounded-full"
                        style={{ width: `${Math.round((item.count / wishlistData[0].count) * 60)}px` }}
                      />
                      <span className="text-sm font-medium text-[#1C1C1A]">{item.count}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm text-right text-gray-500">{pct}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
