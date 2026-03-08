import { cn } from '@/lib/utils';

type BadgeVariant =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'shipping'
  | 'delivered'
  | 'cancelled'
  | 'returned'
  | 'active'
  | 'inactive'
  | 'approved'
  | 'rejected';

const variants: Record<BadgeVariant, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  preparing: 'bg-purple-100 text-purple-800',
  shipping: 'bg-orange-100 text-orange-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  returned: 'bg-gray-100 text-gray-800',
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-600',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
};

const labels: Record<BadgeVariant, string> = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  preparing: 'Đang đóng gói',
  shipping: 'Đang giao',
  delivered: 'Đã giao',
  cancelled: 'Đã hủy',
  returned: 'Hoàn trả',
  active: 'Hoạt động',
  inactive: 'Vô hiệu',
  approved: 'Đã duyệt',
  rejected: 'Từ chối',
};

export function Badge({
  variant,
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children?: React.ReactNode;
}) {
  const v = variant || 'pending';
  return (
    <span className={cn('px-2 py-1 text-xs font-medium', variants[v], className)}>
      {children ?? labels[v]}
    </span>
  );
}
