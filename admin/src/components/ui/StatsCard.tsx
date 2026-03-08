import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon: LucideIcon;
}

export function StatsCard({ title, value, change, positive, icon: Icon }: StatsCardProps) {
  return (
    <div className="bg-white p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs uppercase tracking-wider text-gray-500">{title}</p>
        <div className="p-2 bg-[#F5F5F3]">
          <Icon size={18} className="text-[#1C1C1A]" />
        </div>
      </div>
      <p className="text-2xl font-semibold text-[#1C1C1A]">{value}</p>
      {change && (
        <p className={cn('text-xs mt-2', positive ? 'text-green-600' : 'text-red-600')}>
          {change}
        </p>
      )}
    </div>
  );
}
