'use client';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { TrendingUp, ShoppingBag, DollarSign, Users } from 'lucide-react';
import { StatsCard } from '@/components/ui/StatsCard';
import { mockDashboardStats, mockOrders, mockProducts } from '@/lib/adminMockData';
import { formatPrice } from '@/lib/utils';

// Compute derived data
const totalRevenue = mockDashboardStats.revenueChart.reduce((s, d) => s + d.revenue, 0);
const totalOrders = mockDashboardStats.revenueChart.reduce((s, d) => s + d.orders, 0);
const avgOrderValue = Math.round(totalRevenue / totalOrders);

const deliveredOrders = mockOrders.filter((o) => o.status === 'DELIVERED');
const deliveredRevenue = deliveredOrders.reduce((s, o) => s + o.total, 0);

// Monthly trend data - combine revenue and orders for comparison
const trendData = mockDashboardStats.revenueChart.map((d) => ({
  ...d,
  avgOrder: Math.round(d.revenue / (d.orders || 1)),
}));

// Top 10 products table (using top 5 from mock + some extra mock data)
const topProductsExtended = [
  ...mockDashboardStats.topProducts,
  { name: 'Áo Crop Ribbed', count: 22, revenue: 8360000 },
  { name: 'Quần Jogger Đen', count: 19, revenue: 10450000 },
  { name: 'Váy Midi Floral Nhẹ', count: 17, revenue: 15640000 },
  { name: 'Set Đồ Bo Hai Dây', count: 15, revenue: 10200000 },
  { name: 'Áo Knit Tay Dài', count: 12, revenue: 11760000 },
  { name: 'Quần Wide-leg Trắng', count: 11, revenue: 9350000 },
].slice(0, 10);

export default function RevenueReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Báo cáo doanh thu</h1>
        <p className="text-sm text-gray-500 mt-0.5">Tháng 1 - Tháng 7, 2025</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <StatsCard
          title="Tổng doanh thu"
          value={formatPrice(totalRevenue)}
          change="+8.3% so với cùng kỳ"
          positive
          icon={DollarSign}
        />
        <StatsCard
          title="Tổng đơn hàng"
          value={totalOrders.toString()}
          change="Jan-Jul 2025"
          positive
          icon={ShoppingBag}
        />
        <StatsCard
          title="Giá trị TB/đơn"
          value={formatPrice(avgOrderValue)}
          icon={TrendingUp}
        />
        <StatsCard
          title="Đơn đã giao thành công"
          value={formatPrice(deliveredRevenue)}
          change={`${deliveredOrders.length} đơn`}
          positive
          icon={Users}
        />
      </div>

      {/* Bar Chart - Monthly Revenue */}
      <div className="bg-white border border-gray-100 p-6">
        <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
          Doanh thu theo tháng
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={trendData} margin={{ top: 0, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 11, fill: '#6b7280' }}
              tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 11, fill: '#6b7280' }}
            />
            <Tooltip
              formatter={(value: number, name: string) => {
                if (name === 'revenue') return [formatPrice(value), 'Doanh thu'];
                if (name === 'orders') return [value, 'Số đơn'];
                return [value, name];
              }}
              contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }}
            />
            <Legend
              formatter={(v) => (v === 'revenue' ? 'Doanh thu' : 'Số đơn')}
              iconSize={10}
            />
            <Bar yAxisId="left" dataKey="revenue" fill="#1C1C1A" radius={[2, 2, 0, 0]} />
            <Bar yAxisId="right" dataKey="orders" fill="#C5A882" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart - Trend */}
      <div className="bg-white border border-gray-100 p-6">
        <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
          Xu hướng giá trị trung bình / đơn
        </h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={trendData} margin={{ top: 0, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis
              tick={{ fontSize: 11, fill: '#6b7280' }}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip
              formatter={(value: number) => [formatPrice(value), 'Giá trị TB/đơn']}
              contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }}
            />
            <Line
              type="monotone"
              dataKey="avgOrder"
              stroke="#C5A882"
              strokeWidth={2}
              dot={{ fill: '#C5A882', r: 4 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top 10 Products */}
      <div className="bg-white border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Top 10 sản phẩm bán chạy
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
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Số lượng đã bán
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Doanh thu
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                % Tổng DT
              </th>
            </tr>
          </thead>
          <tbody>
            {topProductsExtended.map((p, i) => {
              const pct = ((p.revenue / totalRevenue) * 100).toFixed(1);
              return (
                <tr
                  key={p.name}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-3 text-sm text-gray-400">{i + 1}</td>
                  <td className="px-6 py-3 text-sm font-medium text-[#1C1C1A]">{p.name}</td>
                  <td className="px-6 py-3 text-sm text-right text-gray-600">{p.count}</td>
                  <td className="px-6 py-3 text-sm text-right font-medium text-[#1C1C1A]">
                    {formatPrice(p.revenue)}
                  </td>
                  <td className="px-6 py-3 text-sm text-right text-gray-500">{pct}%</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-200">
              <td colSpan={2} className="px-6 py-3 text-sm font-semibold">
                Tổng cộng
              </td>
              <td className="px-6 py-3 text-sm text-right font-semibold">
                {topProductsExtended.reduce((s, p) => s + p.count, 0)}
              </td>
              <td className="px-6 py-3 text-sm text-right font-semibold text-[#1C1C1A]">
                {formatPrice(topProductsExtended.reduce((s, p) => s + p.revenue, 0))}
              </td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
