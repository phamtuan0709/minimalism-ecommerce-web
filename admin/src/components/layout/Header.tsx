'use client';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, LogOut } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';

const breadcrumbMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/staff': 'Danh sách nhân viên',
  '/staff/new': 'Thêm nhân viên',
  '/vouchers': 'Voucher',
  '/banners': 'Banner',
  '/collections': 'Bộ sưu tập',
  '/featured': 'Sản phẩm nổi bật',
  '/notifications': 'Thông báo',
  '/products': 'Danh sách sản phẩm',
  '/products/new': 'Thêm sản phẩm',
  '/inventory': 'Tồn kho',
  '/orders/incoming': 'Đơn hàng mới',
  '/orders': 'Quản lý đơn hàng',
  '/payments': 'Xác nhận thanh toán',
  '/returns': 'Hoàn trả',
  '/reports/revenue': 'Báo cáo doanh thu',
  '/reports/wishlist': 'Wishlist',
  '/customers': 'Khách hàng',
  '/feedback': 'Duyệt đánh giá',
};

export default function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAdminAuth();

  const title = breadcrumbMap[pathname] || 'Admin';

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-30 h-[58px] bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">MINIMAL Admin</span>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-medium text-[#1C1C1A]">{title}</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-[#1C1C1A] transition-colors">
          <Bell size={18} />
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <div className="w-7 h-7 rounded-full bg-[#1C1C1A] flex items-center justify-center text-white text-xs font-medium">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <span className="font-medium">{user?.name || 'Admin'}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-600 transition-colors"
        >
          <LogOut size={14} />
          <span>Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}
