'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Tag,
  Image,
  Grid3X3,
  Star,
  Bell,
  Package,
  Plus,
  BarChart2,
  Inbox,
  ShoppingBag,
  CreditCard,
  RotateCcw,
  TrendingUp,
  Heart,
  User,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navGroups = [
  {
    label: 'Tổng quan',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Nhân sự',
    items: [
      { href: '/staff', label: 'Danh sách nhân viên', icon: Users },
      { href: '/staff/new', label: 'Thêm nhân viên', icon: UserPlus },
    ],
  },
  {
    label: 'Marketing',
    items: [
      { href: '/vouchers', label: 'Voucher', icon: Tag },
      { href: '/banners', label: 'Banner', icon: Image },
      { href: '/collections', label: 'Bộ sưu tập', icon: Grid3X3 },
      { href: '/featured', label: 'Sản phẩm nổi bật', icon: Star },
      { href: '/notifications', label: 'Thông báo', icon: Bell },
    ],
  },
  {
    label: 'Sản phẩm',
    items: [
      { href: '/products', label: 'Danh sách', icon: Package },
      { href: '/products/new', label: 'Thêm sản phẩm', icon: Plus },
      { href: '/inventory', label: 'Tồn kho', icon: BarChart2 },
    ],
  },
  {
    label: 'Đơn hàng',
    items: [
      { href: '/orders/incoming', label: 'Đơn mới', icon: Inbox },
      { href: '/orders', label: 'Quản lý đơn', icon: ShoppingBag },
      { href: '/payments', label: 'Xác nhận TT', icon: CreditCard },
      { href: '/returns', label: 'Hoàn trả', icon: RotateCcw },
    ],
  },
  {
    label: 'Báo cáo',
    items: [
      { href: '/reports/revenue', label: 'Doanh thu', icon: TrendingUp },
      { href: '/reports/wishlist', label: 'Wishlist', icon: Heart },
    ],
  },
  {
    label: 'Khách hàng',
    items: [
      { href: '/customers', label: 'Khách hàng', icon: User },
      { href: '/feedback', label: 'Duyệt đánh giá', icon: MessageSquare },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-[#1C1C1A] flex flex-col overflow-y-auto z-40">
      <div className="px-6 py-5 border-b border-white/10">
        <h1 className="text-xl font-light text-white tracking-[0.3em]">MINIMAL</h1>
        <p className="text-white/30 text-[10px] tracking-widest uppercase mt-0.5">Admin</p>
      </div>

      <nav className="flex-1 py-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-1">
            <p className="px-6 py-2 text-[10px] font-medium tracking-widest uppercase text-white/30">
              {group.label}
            </p>
            {group.items.map((item) => {
              const isActive =
                item.href === '/dashboard'
                  ? pathname === '/dashboard'
                  : pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-6 py-2 text-sm transition-colors',
                    isActive
                      ? 'text-[#C5A882] bg-white/5'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  )}
                >
                  <item.icon size={15} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
