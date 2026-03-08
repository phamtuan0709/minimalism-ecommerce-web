'use client';
import { useState } from 'react';
import { CheckCircle, XCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { mockReviews } from '@/lib/adminMockData';
import { formatDate } from '@/lib/utils';
import type { Review } from '@/types';

type StatusTab = 'ALL' | Review['status'];

const STATUS_TABS: { key: StatusTab; label: string }[] = [
  { key: 'ALL', label: 'Tất cả' },
  { key: 'PENDING', label: 'Chờ duyệt' },
  { key: 'APPROVED', label: 'Đã duyệt' },
  { key: 'REJECTED', label: 'Từ chối' },
];

const STATUS_STYLES: Record<Review['status'], string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  APPROVED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
};

const STATUS_LABELS: Record<Review['status'], string> = {
  PENDING: 'Chờ duyệt',
  APPROVED: 'Đã duyệt',
  REJECTED: 'Từ chối',
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={12}
          className={s <= rating ? 'text-[#C5A882] fill-[#C5A882]' : 'text-gray-300'}
        />
      ))}
    </div>
  );
}

export default function FeedbackPage() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [activeTab, setActiveTab] = useState<StatusTab>('PENDING');

  const filtered = reviews.filter((r) => activeTab === 'ALL' || r.status === activeTab);

  const approve = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'APPROVED' as const } : r))
    );
  };

  const reject = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'REJECTED' as const } : r))
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-[#1C1C1A]">Duyệt đánh giá</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {reviews.filter((r) => r.status === 'PENDING').length} đánh giá chờ duyệt
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1">
        {STATUS_TABS.map((tab) => {
          const count =
            tab.key === 'ALL'
              ? reviews.length
              : reviews.filter((r) => r.status === tab.key).length;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-xs whitespace-nowrap font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-[#1C1C1A] text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400'
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Reviews */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-gray-100 py-12 text-center text-sm text-gray-400">
          Không có đánh giá nào.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((review) => (
            <div key={review.id} className="bg-white border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F5F5F3] flex items-center justify-center text-sm font-medium text-[#1C1C1A] flex-shrink-0">
                    {review.customer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1C1C1A]">{review.customer.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      về{' '}
                      <span className="font-medium text-gray-700">{review.product.name}</span>
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating rating={review.rating} />
                      <span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 font-medium ${STATUS_STYLES[review.status]}`}>
                    {STATUS_LABELS[review.status]}
                  </span>
                </div>
              </div>

              {review.title && (
                <p className="text-sm font-medium text-gray-800 mb-1">{review.title}</p>
              )}
              <p className="text-sm text-gray-600">{review.content}</p>

              {review.status === 'PENDING' && (
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                  <Button size="sm" onClick={() => approve(review.id)}>
                    <CheckCircle size={13} className="mr-1.5" />
                    Duyệt
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => reject(review.id)}>
                    <XCircle size={13} className="mr-1.5" />
                    Từ chối
                  </Button>
                </div>
              )}
              {review.status !== 'PENDING' && (
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                  {review.status === 'APPROVED' && (
                    <Button size="sm" variant="danger" onClick={() => reject(review.id)}>
                      <XCircle size={13} className="mr-1.5" />
                      Thu hồi duyệt
                    </Button>
                  )}
                  {review.status === 'REJECTED' && (
                    <Button size="sm" variant="outline" onClick={() => approve(review.id)}>
                      <CheckCircle size={13} className="mr-1.5" />
                      Duyệt lại
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
