'use client';
import { useState } from 'react';
import { Send, Bell } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatDateTime } from '@/lib/utils';

interface NotificationRecord {
  id: string;
  title: string;
  body: string;
  target: string;
  sentAt: string;
  count: number;
}

const initialHistory: NotificationRecord[] = [
  {
    id: 'n1',
    title: 'Flash Sale Cuối Tuần!',
    body: 'Giảm đến 30% cho các sản phẩm trong bộ sưu tập Hè. Chỉ trong 48 giờ!',
    target: 'all',
    sentAt: '2025-06-28T10:00:00Z',
    count: 1240,
  },
  {
    id: 'n2',
    title: 'Đơn hàng của bạn đã được giao',
    body: 'Đơn hàng ORD-001 đã được giao thành công. Cảm ơn bạn đã mua sắm!',
    target: 'c1',
    sentAt: '2025-06-04T14:00:00Z',
    count: 1,
  },
  {
    id: 'n3',
    title: 'BST Mới Đã Về!',
    body: 'Bộ sưu tập Minimal Essentials 2025 đã chính thức ra mắt. Khám phá ngay!',
    target: 'all',
    sentAt: '2025-06-15T09:00:00Z',
    count: 1180,
  },
  {
    id: 'n4',
    title: 'Voucher Đặc Biệt Dành Cho Bạn',
    body: 'Chúc mừng sinh nhật! Nhận ngay voucher giảm 15% đơn hàng tiếp theo.',
    target: 'birthday',
    sentAt: '2025-07-01T08:00:00Z',
    count: 23,
  },
];

const TARGET_OPTIONS = [
  { value: 'all', label: 'Tất cả khách hàng' },
  { value: 'active', label: 'Khách hàng đang hoạt động' },
  { value: 'new', label: 'Khách hàng mới (30 ngày)' },
  { value: 'vip', label: 'Khách hàng VIP (>5 đơn)' },
  { value: 'birthday', label: 'Khách hàng có sinh nhật hôm nay' },
];

export default function NotificationsPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [target, setTarget] = useState('all');
  const [sending, setSending] = useState(false);
  const [history, setHistory] = useState<NotificationRecord[]>(initialHistory);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 1000));
    const newRecord: NotificationRecord = {
      id: `n${Date.now()}`,
      title,
      body,
      target,
      sentAt: new Date().toISOString(),
      count: target === 'all' ? 1240 : Math.floor(Math.random() * 200) + 10,
    };
    setHistory((prev) => [newRecord, ...prev]);
    setTitle('');
    setBody('');
    setTarget('all');
    setSending(false);
    alert('Thông báo đã được gửi thành công! (Mock)');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Push Notification</h1>
        <p className="text-sm text-gray-500 mt-0.5">Gửi thông báo đến khách hàng</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Compose */}
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
            Soạn thông báo
          </h2>
          <form onSubmit={handleSend} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Tiêu đề *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={100}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="Flash Sale Cuối Tuần!"
              />
              <p className="text-xs text-gray-400 text-right mt-0.5">{title.length}/100</p>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Nội dung *
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
                rows={4}
                maxLength={250}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] resize-none"
                placeholder="Nội dung thông báo chi tiết..."
              />
              <p className="text-xs text-gray-400 text-right mt-0.5">{body.length}/250</p>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Đối tượng
              </label>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A] bg-white"
              >
                {TARGET_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Preview */}
            {(title || body) && (
              <div className="bg-[#F5F5F3] p-4 border-l-2 border-[#C5A882]">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">Preview</p>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#1C1C1A] flex items-center justify-center flex-shrink-0">
                    <Bell size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{title || 'Tiêu đề...'}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{body || 'Nội dung...'}</p>
                  </div>
                </div>
              </div>
            )}

            <Button type="submit" disabled={sending} className="w-full">
              <Send size={14} className="mr-2" />
              {sending ? 'Đang gửi...' : 'Gửi thông báo'}
            </Button>
          </form>
        </div>

        {/* History */}
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700 mb-4">
            Lịch sử gửi
          </h2>
          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {history.map((record) => (
              <div key={record.id} className="border border-gray-100 p-3">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm font-medium text-[#1C1C1A]">{record.title}</p>
                  <span className="text-xs bg-[#F5F5F3] text-gray-600 px-2 py-0.5 ml-2 flex-shrink-0">
                    {record.count} người
                  </span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{record.body}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-400">
                    {TARGET_OPTIONS.find((o) => o.value === record.target)?.label || record.target}
                  </span>
                  <span className="text-xs text-gray-400">{formatDateTime(record.sentAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
