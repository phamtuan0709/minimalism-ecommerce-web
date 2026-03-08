'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { User, MapPin, Package, Heart, RotateCcw, LogOut, Plus, Trash2, Check } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const profileSchema = z.object({
  name: z.string().min(2, 'Tên ít nhất 2 ký tự'),
  email: z.string().email('Email không hợp lệ'),
  phone: z.string().optional(),
  dob: z.string().optional(),
})

type ProfileFormData = z.infer<typeof profileSchema>

const addressSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(10),
  address: z.string().min(5),
  district: z.string().min(2),
  city: z.string().min(2),
})

type AddressFormData = z.infer<typeof addressSchema>

const MOCK_ADDRESSES = [
  {
    id: 'a1',
    fullName: 'Nguyễn Thị Lan',
    phone: '0901234567',
    address: '123 Nguyễn Huệ',
    district: 'Quận 1',
    city: 'TP. Hồ Chí Minh',
    isDefault: true,
  },
  {
    id: 'a2',
    fullName: 'Nguyễn Thị Lan',
    phone: '0901234567',
    address: '45 Trần Phú',
    district: 'Đà Nẵng',
    city: 'Đà Nẵng',
    isDefault: false,
  },
]

const NAV_ITEMS = [
  { id: 'profile', label: 'Thông tin cá nhân', icon: User, href: '/profile' },
  { id: 'orders', label: 'Đơn hàng của tôi', icon: Package, href: '/orders' },
  { id: 'wishlist', label: 'Yêu thích', icon: Heart, href: '/wishlist' },
  { id: 'returns', label: 'Đổi trả & Đánh giá', icon: RotateCcw, href: '/returns' },
]

export default function ProfilePage() {
  const router = useRouter()
  const { user, logout, isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState<'info' | 'address'>('info')
  const [savedSuccess, setSavedSuccess] = useState(false)
  const [addresses, setAddresses] = useState(MOCK_ADDRESSES)
  const [showAddAddress, setShowAddAddress] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || 'Nguyễn Thị Lan',
      email: user?.email || 'lan@example.com',
      phone: user?.phone || '0901234567',
      dob: user?.dob || '1995-06-15',
    },
  })

  const {
    register: registerAddress,
    handleSubmit: handleAddressSubmit,
    reset: resetAddress,
    formState: { errors: addressErrors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
  })

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-secondary mb-4">
            Bạn cần đăng nhập để xem trang này
          </p>
          <Link
            href="/login"
            className="px-6 py-3 bg-primary text-white text-xs tracking-widest uppercase hover:bg-accent transition-colors"
          >
            Đăng nhập
          </Link>
        </div>
      </div>
    )
  }

  const onProfileSubmit = async (data: ProfileFormData) => {
    await new Promise((r) => setTimeout(r, 600))
    setSavedSuccess(true)
    setTimeout(() => setSavedSuccess(false), 3000)
  }

  const onAddressSubmit = (data: AddressFormData) => {
    const newAddress = {
      id: 'a' + Date.now(),
      ...data,
      isDefault: addresses.length === 0,
    }
    setAddresses([...addresses, newAddress])
    setShowAddAddress(false)
    resetAddress()
  }

  const deleteAddress = (id: string) => {
    setAddresses(addresses.filter((a) => a.id !== id))
  }

  const setDefault = (id: string) => {
    setAddresses(
      addresses.map((a) => ({ ...a, isDefault: a.id === id }))
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border">
        <div className="max-w-container mx-auto px-6 py-8">
          <h1 className="font-display text-4xl font-light text-primary">
            Tài khoản
          </h1>
          <p className="text-secondary text-sm mt-1">
            Xin chào, {user?.name || 'khách hàng'}
          </p>
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                const isActive = item.id === 'profile'
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-secondary hover:text-primary hover:bg-border/50'
                    )}
                  >
                    <Icon size={16} />
                    {item.label}
                  </Link>
                )
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-secondary hover:text-error transition-colors"
              >
                <LogOut size={16} />
                Đăng xuất
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="flex border-b border-border mb-6">
              {[
                { id: 'info', label: 'Thông tin cá nhân' },
                { id: 'address', label: 'Địa chỉ giao hàng' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'info' | 'address')}
                  className={cn(
                    'px-5 py-3 text-xs tracking-[0.1em] uppercase transition-colors border-b-2',
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-secondary hover:text-primary'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Profile Form */}
            {activeTab === 'info' && (
              <form onSubmit={handleSubmit(onProfileSubmit)}>
                {savedSuccess && (
                  <div className="mb-5 px-4 py-3 bg-accent/10 border border-accent/30 text-sm text-primary flex items-center gap-2">
                    <Check size={14} className="text-accent" />
                    Thông tin đã được cập nhật thành công
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Họ và tên
                    </label>
                    <input
                      {...register('name')}
                      className={cn(
                        'w-full px-4 py-3 border text-sm text-primary focus:outline-none transition-colors bg-bg',
                        errors.name
                          ? 'border-error'
                          : 'border-border focus:border-primary'
                      )}
                    />
                    {errors.name && (
                      <p className="text-xs text-error mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Email
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      className="w-full px-4 py-3 border border-border text-sm text-secondary focus:outline-none bg-bg cursor-not-allowed opacity-60"
                      readOnly
                    />
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Số điện thoại
                    </label>
                    <input
                      {...register('phone')}
                      className="w-full px-4 py-3 border border-border text-sm text-primary focus:outline-none focus:border-primary transition-colors bg-bg"
                    />
                  </div>

                  <div>
                    <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                      Ngày sinh
                    </label>
                    <input
                      {...register('dob')}
                      type="date"
                      className="w-full px-4 py-3 border border-border text-sm text-primary focus:outline-none focus:border-primary transition-colors bg-bg"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    className="px-7 py-3 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </form>
            )}

            {/* Address Book */}
            {activeTab === 'address' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm text-secondary">
                    {addresses.length} địa chỉ đã lưu
                  </p>
                  <button
                    onClick={() => setShowAddAddress(true)}
                    className="flex items-center gap-2 text-xs tracking-[0.1em] uppercase text-primary hover:text-accent transition-colors border border-border px-4 py-2 hover:border-accent"
                  >
                    <Plus size={12} />
                    Thêm địa chỉ
                  </button>
                </div>

                <div className="space-y-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={cn(
                        'border p-4',
                        addr.isDefault ? 'border-accent' : 'border-border'
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm font-medium text-primary">
                              {addr.fullName}
                            </p>
                            {addr.isDefault && (
                              <span className="text-[10px] px-2 py-0.5 bg-accent text-white tracking-wide uppercase">
                                Mặc định
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-secondary">
                            {addr.phone}
                          </p>
                          <p className="text-sm text-secondary mt-0.5">
                            {addr.address}, {addr.district}, {addr.city}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {!addr.isDefault && (
                            <button
                              onClick={() => setDefault(addr.id)}
                              className="text-xs text-secondary hover:text-primary transition-colors"
                            >
                              Đặt mặc định
                            </button>
                          )}
                          <button
                            onClick={() => deleteAddress(addr.id)}
                            className="text-secondary hover:text-error transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Address Form */}
                {showAddAddress && (
                  <div className="mt-5 border border-border p-5">
                    <h3 className="text-xs tracking-[0.15em] uppercase text-primary mb-4">
                      Thêm địa chỉ mới
                    </h3>
                    <form
                      onSubmit={handleAddressSubmit(onAddressSubmit)}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      {[
                        { field: 'fullName' as const, label: 'Họ và tên' },
                        { field: 'phone' as const, label: 'Số điện thoại' },
                        {
                          field: 'address' as const,
                          label: 'Địa chỉ',
                          full: true,
                        },
                        { field: 'district' as const, label: 'Quận/Huyện' },
                        { field: 'city' as const, label: 'Tỉnh/Thành' },
                      ].map(({ field, label, full }) => (
                        <div key={field} className={full ? 'sm:col-span-2' : ''}>
                          <label className="text-xs tracking-[0.1em] uppercase text-secondary block mb-1.5">
                            {label}
                          </label>
                          <input
                            {...registerAddress(field)}
                            className="w-full px-4 py-3 border border-border text-sm text-primary focus:outline-none focus:border-primary transition-colors bg-bg"
                          />
                        </div>
                      ))}
                      <div className="sm:col-span-2 flex gap-3">
                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-primary text-white text-xs tracking-[0.1em] uppercase hover:bg-accent transition-colors"
                        >
                          Lưu địa chỉ
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddAddress(false)
                            resetAddress()
                          }}
                          className="px-6 py-2.5 border border-border text-secondary text-xs tracking-[0.1em] uppercase hover:border-primary hover:text-primary transition-colors"
                        >
                          Hủy
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
