'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { mockCustomers } from '@/lib/adminMockData';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Customer } from '@/types';

export default function CustomersPage() {
  const [search, setSearch] = useState('');

  const filtered = mockCustomers.filter((c) => {
    return (
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.phone && c.phone.includes(search))
    );
  });

  const totalRevenue = mockCustomers.reduce((s, c) => s + c.totalSpent, 0);
  const avgSpend = Math.round(totalRevenue / mockCustomers.length);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Khách hàng</h1>
        <p className="text-sm text-gray-500 mt-0.5">{mockCustomers.length} khách hàng</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-gray-100 p-5">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Tổng khách hàng</p>
          <p className="text-2xl font-semibold text-[#1C1C1A]">{mockCustomers.length}</p>
        </div>
        <div className="bg-white border border-gray-100 p-5">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Tổng doanh thu</p>
          <p className="text-2xl font-semibold text-[#1C1C1A]">{formatPrice(totalRevenue)}</p>
        </div>
        <div className="bg-white border border-gray-100 p-5">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Chi tiêu TB / KH</p>
          <p className="text-2xl font-semibold text-[#1C1C1A]">{formatPrice(avgSpend)}</p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border border-gray-100 p-4">
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm theo tên, email, SĐT..."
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
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Khách hàng
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Email
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Điện thoại
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Số đơn
              </th>
              <th className="text-right px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Tổng chi tiêu
              </th>
              <th className="text-left px-6 py-3 text-xs uppercase tracking-wider text-gray-500">
                Ngày đăng ký
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((customer) => (
              <tr
                key={customer.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#C5A882]/30 flex items-center justify-center text-[#1C1C1A] text-xs font-medium flex-shrink-0">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#1C1C1A]">{customer.name}</p>
                      {customer.totalSpent >= 5000000 && (
                        <span className="text-[10px] bg-[#C5A882]/20 text-[#C5A882] px-1.5 py-0.5">
                          VIP
                        </span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{customer.email}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{customer.phone || '—'}</td>
                <td className="px-6 py-4 text-sm text-right font-medium text-gray-700">
                  {customer.ordersCount}
                </td>
                <td className="px-6 py-4 text-sm text-right font-medium text-[#1C1C1A]">
                  {formatPrice(customer.totalSpent)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {formatDate(customer.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">
            Không tìm thấy khách hàng nào.
          </div>
        )}
      </div>
    </div>
  );
}
