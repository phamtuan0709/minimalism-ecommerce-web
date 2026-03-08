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
import { TrendingUp, ShoppingBag, Package, Users } from 'lucide-react';
import { StatsCard } from '@/components/ui/StatsCard';
import { Badge } from '@/components/ui/Badge';
import { mockDashboardStats } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { OrderStatus } from '@/types';

const statusVariantMap: Record<OrderStatus, 'pending' | 'confirmed' | 'preparing' | 'shipping' | 'delivered' | 'cancelled' | 'returned'> = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  RETURNED: 'returned',
};

export default function DashboardPage() {
  const stats = mockDashboardStats;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Tổng quan</h1>
        <p className="text-sm text-gray-500 mt-0.5">Chào mừng trở lại! Đây là tóm tắt hoạt động của cửa hàng.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatsCard
          title="Doanh thu tháng"
          value={formatPrice(stats.revenueThisMonth)}
          change={`+${stats.revenueGrowth}% so với tháng trước`}
          positive={stats.revenueGrowth > 0}
          icon={TrendingUp}
        />
        <StatsCard
          title="Đơn hàng mới"
          value={stats.newOrders.toString()}
          change={`+${stats.ordersGrowth}% so với tháng trước`}
          positive={stats.ordersGrowth > 0}
          icon={ShoppingBag}
        />
        <StatsCard
          title="Tổng sản phẩm"
          value={stats.totalProducts.toString()}
          icon={Package}
        />
        <StatsCard
          title="Tổng khách hàng"
          value={stats.totalCustomers.toString()}
          icon={Users}
        />
      </div>

      {/* Revenue Chart + Top Products */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white border border-gray-100 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
            Doanh thu theo tháng
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stats.revenueChart} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis
                tick={{ fontSize: 11, fill: '#6b7280' }}
                tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`}
              />
              <Tooltip
                formatter={(value: number) => [formatPrice(value), 'Doanh thu']}
                labelStyle={{ fontSize: 12 }}
                contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }}
              />
              <Bar dataKey="revenue" fill="#1C1C1A" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
            Top sản phẩm
          </h2>
          <div className="space-y-3">
            {stats.topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1C1C1A] truncate">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.count} đơn · {formatPrice(p.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Đơn hàng gần đây
          </h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Mã đơn
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Khách hàng
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Ngày đặt
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Tổng tiền
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Trạng thái
              </th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders.map((order) => (
              <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-sm font-medium text-[#1C1C1A]">{order.id}</td>
                <td className="px-6 py-3 text-sm text-gray-700">{order.customer.name}</td>
                <td className="px-6 py-3 text-sm text-gray-500">{formatDate(order.createdAt)}</td>
                <td className="px-6 py-3 text-sm font-medium text-[#1C1C1A]">
                  {formatPrice(order.total)}
                </td>
                <td className="px-6 py-3">
                  <Badge variant={statusVariantMap[order.status]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
