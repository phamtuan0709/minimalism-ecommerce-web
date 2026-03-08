'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { formatPrice } from '@/lib/utils'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderRef = searchParams.get('ref') || 'MIN' + Date.now().toString().slice(-6)
  const total = Number(searchParams.get('total') || 0)

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-md mx-auto"
      >
        {/* Animated Checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 mx-auto mb-8"
        >
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="39" stroke="#C5A882" strokeWidth="2" />
            <motion.path
              d="M24 40.5L34.5 51L56 29"
              stroke="#C5A882"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
            Đặt hàng thành công
          </p>
          <h1 className="font-display text-4xl font-light text-primary mb-4">
            Cảm ơn bạn!
          </h1>
          <p className="text-secondary text-sm leading-relaxed mb-6">
            Đơn hàng của bạn đã được xác nhận và đang được xử lý. Chúng tôi
            sẽ gửi email xác nhận và thông báo khi hàng được giao.
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="border border-border p-6 mb-8 text-left"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-secondary mb-1">
                Mã đơn hàng
              </p>
              <p className="text-sm font-medium text-primary">{orderRef}</p>
            </div>
            {total > 0 && (
              <div>
                <p className="text-xs tracking-[0.1em] uppercase text-secondary mb-1">
                  Tổng tiền
                </p>
                <p className="text-sm font-medium text-primary">
                  {formatPrice(total)}
                </p>
              </div>
            )}
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-secondary mb-1">
                Trạng thái
              </p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-sm text-primary">Đang xử lý</span>
              </div>
            </div>
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-secondary mb-1">
                Thời gian giao
              </p>
              <p className="text-sm text-primary">2-5 ngày làm việc</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link
            href="/orders"
            className="px-7 py-3.5 border border-primary text-primary text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-colors duration-300"
          >
            Xem đơn hàng
          </Link>
          <Link
            href="/products"
            className="px-7 py-3.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300"
          >
            Tiếp tục mua sắm
          </Link>
        </motion.div>

        {/* Help Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-xs text-secondary mt-8"
        >
          Cần hỗ trợ?{' '}
          <a
            href="mailto:hello@minimal.vn"
            className="text-primary hover:text-accent transition-colors underline"
          >
            Liên hệ với chúng tôi
          </a>
        </motion.p>
      </motion.div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-bg flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent animate-spin" />
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  )
}
