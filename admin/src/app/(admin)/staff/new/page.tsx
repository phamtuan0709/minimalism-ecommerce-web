'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Toggle } from '@/components/ui/Toggle';

const ALL_PERMISSIONS = [
  { key: 'products', label: 'Quản lý sản phẩm' },
  { key: 'orders', label: 'Quản lý đơn hàng' },
  { key: 'customers', label: 'Quản lý khách hàng' },
  { key: 'staff', label: 'Quản lý nhân viên' },
  { key: 'reports', label: 'Xem báo cáo' },
  { key: 'marketing', label: 'Marketing' },
  { key: 'inventory', label: 'Quản lý kho' },
  { key: 'returns', label: 'Quản lý hoàn trả' },
];

export default function NewStaffPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'STAFF'>('STAFF');
  const [permissions, setPermissions] = useState<string[]>(['orders']);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const togglePermission = (key: string) => {
    setPermissions((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]
    );
  };

  const handleRoleChange = (newRole: 'ADMIN' | 'STAFF') => {
    setRole(newRole);
    if (newRole === 'ADMIN') {
      setPermissions(ALL_PERMISSIONS.map((p) => p.key));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    alert('Nhân viên đã được tạo thành công! (Mock)');
    router.push('/staff');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[#1C1C1A]">Thêm nhân viên</h1>
          <p className="text-sm text-gray-500 mt-0.5">Tạo tài khoản nhân viên mới</p>
        </div>
        <Button variant="ghost" onClick={() => router.back()}>
          Hủy
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Info */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">
            Thông tin cá nhân
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Họ tên *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="Nguyễn Văn A"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
                Số điện thoại
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
                placeholder="0901234567"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Email *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              placeholder="nhanvien@minimal.vn"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-600 mb-1.5">
              Mật khẩu *
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#1C1C1A]"
              placeholder="Tối thiểu 6 ký tự"
            />
          </div>
        </div>

        {/* Role */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">Vai trò</h2>
          <div className="flex gap-4">
            {(['ADMIN', 'STAFF'] as const).map((r) => (
              <label
                key={r}
                className={`flex items-center gap-2 px-4 py-3 border cursor-pointer transition-colors ${
                  role === r
                    ? 'border-[#1C1C1A] bg-[#1C1C1A] text-white'
                    : 'border-gray-200 text-gray-700 hover:border-gray-400'
                }`}
              >
                <input
                  type="radio"
                  value={r}
                  checked={role === r}
                  onChange={() => handleRoleChange(r)}
                  className="sr-only"
                />
                <span className="text-sm font-medium">{r}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Permissions */}
        <div className="bg-white border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-700">Quyền hạn</h2>
          <div className="grid grid-cols-2 gap-3">
            {ALL_PERMISSIONS.map((perm) => (
              <label
                key={perm.key}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={permissions.includes(perm.key)}
                  onChange={() => togglePermission(perm.key)}
                  disabled={role === 'ADMIN'}
                  className="w-4 h-4 border border-gray-300 checked:accent-[#1C1C1A]"
                />
                <span className="text-sm text-gray-700">{perm.label}</span>
              </label>
            ))}
          </div>
          {role === 'ADMIN' && (
            <p className="text-xs text-gray-400">Admin có tất cả quyền hạn.</p>
          )}
        </div>

        {/* Active */}
        <div className="bg-white border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Kích hoạt tài khoản</p>
              <p className="text-xs text-gray-400 mt-0.5">Nhân viên có thể đăng nhập ngay</p>
            </div>
            <Toggle checked={isActive} onChange={setIsActive} />
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3 justify-end">
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            Hủy
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Đang tạo...' : 'Tạo nhân viên'}
          </Button>
        </div>
      </form>
    </div>
  );
}
