'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const registerSchema = z
  .object({
    name: z.string().min(2, 'Tên ít nhất 2 ký tự'),
    email: z.string().email('Email không hợp lệ'),
    password: z
      .string()
      .min(8, 'Mật khẩu ít nhất 8 ký tự')
      .regex(/[A-Z]/, 'Mật khẩu phải có ít nhất 1 chữ hoa')
      .regex(/[0-9]/, 'Mật khẩu phải có ít nhất 1 chữ số'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  })

type RegisterFormData = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const router = useRouter()
  const { register: registerUser } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [serverError, setServerError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    setServerError('')
    setIsLoading(true)
    try {
      await registerUser(data.name, data.email, data.password)
      router.push('/')
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } }
      setServerError(
        err?.response?.data?.message ||
          'Đăng ký thất bại. Vui lòng thử lại sau.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center py-20 px-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <Link
            href="/"
            className="font-display text-2xl tracking-[0.3em] font-light text-primary hover:text-accent transition-colors"
          >
            MINIMAL
          </Link>
          <p className="text-xs tracking-[0.2em] uppercase text-secondary mt-4 mb-2">
            Tham gia cùng chúng tôi
          </p>
          <h1 className="font-display text-3xl font-light text-primary">
            Tạo tài khoản
          </h1>
        </div>

        {/* Form Card */}
        <div className="border border-border p-8">
          {serverError && (
            <div className="mb-5 px-4 py-3 bg-error/10 border border-error/30 text-sm text-error">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                Họ và tên
              </label>
              <input
                {...register('name')}
                type="text"
                placeholder="Nguyễn Văn A"
                autoComplete="name"
                className={cn(
                  'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors bg-bg',
                  errors.name
                    ? 'border-error focus:border-error'
                    : 'border-border focus:border-primary'
                )}
              />
              {errors.name && (
                <p className="text-xs text-error mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="email@example.com"
                autoComplete="email"
                className={cn(
                  'w-full px-4 py-3 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors bg-bg',
                  errors.email
                    ? 'border-error focus:border-error'
                    : 'border-border focus:border-primary'
                )}
              />
              {errors.email && (
                <p className="text-xs text-error mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                Mật khẩu
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Ít nhất 8 ký tự, chữ hoa và số"
                  autoComplete="new-password"
                  className={cn(
                    'w-full px-4 py-3 pr-10 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors bg-bg',
                    errors.password
                      ? 'border-error focus:border-error'
                      : 'border-border focus:border-primary'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-error mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                Xác nhận mật khẩu
              </label>
              <div className="relative">
                <input
                  {...register('confirmPassword')}
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Nhập lại mật khẩu"
                  autoComplete="new-password"
                  className={cn(
                    'w-full px-4 py-3 pr-10 border text-sm text-primary placeholder:text-secondary focus:outline-none transition-colors bg-bg',
                    errors.confirmPassword
                      ? 'border-error focus:border-error'
                      : 'border-border focus:border-primary'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-error mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <p className="text-xs text-secondary">
              Bằng cách đăng ký, bạn đồng ý với{' '}
              <Link href="/terms" className="text-primary hover:text-accent">
                Điều khoản sử dụng
              </Link>{' '}
              và{' '}
              <Link href="/privacy" className="text-primary hover:text-accent">
                Chính sách bảo mật
              </Link>
              .
            </p>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Đang đăng ký...' : 'Tạo tài khoản'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-sm text-secondary">
              Đã có tài khoản?{' '}
              <Link
                href="/login"
                className="text-primary hover:text-accent transition-colors font-medium"
              >
                Đăng nhập
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs text-secondary hover:text-primary transition-colors"
          >
            ← Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  )
}
