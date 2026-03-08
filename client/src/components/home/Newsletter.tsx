'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setStatus('loading')
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1200))

    setStatus('success')
    setMessage(
      'Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi những ưu đãi mới nhất đến bạn.'
    )
    setEmail('')
  }

  return (
    <section className="py-20 bg-[#F0EDE7]">
      <div className="max-w-container mx-auto px-6">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-secondary mb-4">
            Cộng đồng MINIMAL
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-primary mb-4">
            Đăng ký nhận tin
          </h2>
          <p className="text-secondary text-sm leading-relaxed mb-8">
            Nhận thông báo về bộ sưu tập mới, ưu đãi độc quyền và những câu
            chuyện phong cách từ MINIMAL. Chúng tôi không gửi spam.
          </p>

          {status === 'success' ? (
            <div className="border border-accent bg-accent/10 px-6 py-4">
              <p className="text-sm text-primary">{message}</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Địa chỉ email của bạn"
                required
                disabled={status === 'loading'}
                className={cn(
                  'flex-1 px-4 py-3 border border-border bg-bg text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-primary transition-colors disabled:opacity-60'
                )}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-7 py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {status === 'loading' ? 'Đang gửi...' : 'Đăng ký'}
              </button>
            </form>
          )}

          <p className="text-xs text-secondary/60 mt-4">
            Bằng cách đăng ký, bạn đồng ý với chính sách bảo mật của chúng
            tôi. Hủy đăng ký bất kỳ lúc nào.
          </p>
        </div>
      </div>
    </section>
  )
}
