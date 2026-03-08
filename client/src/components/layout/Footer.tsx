import Link from 'next/link'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  products: [
    { label: 'Áo', href: '/products?category=ao' },
    { label: 'Quần & Váy', href: '/products?category=quan-vay' },
    { label: 'Áo khoác', href: '/products?category=ao-khoac' },
    { label: 'Sale', href: '/products?sort=sale' },
    { label: 'Hàng mới về', href: '/products?sort=newest' },
  ],
  support: [
    { label: 'Hướng dẫn đặt hàng', href: '/huong-dan' },
    { label: 'Chính sách đổi trả', href: '/doi-tra' },
    { label: 'Chính sách vận chuyển', href: '/van-chuyen' },
    { label: 'Bảng quy đổi size', href: '/size-guide' },
    { label: 'Câu hỏi thường gặp', href: '/faq' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-primary text-white/70 mt-20">
      <div className="max-w-container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-display text-2xl tracking-[0.3em] font-light text-white hover:text-accent transition-colors duration-300 block mb-4"
            >
              MINIMAL
            </Link>
            <p className="text-sm leading-relaxed text-white/60 mb-6">
              Thương hiệu thời trang tối giản cao cấp, lấy cảm hứng từ vẻ đẹp
              giản dị và vượt thời gian. Mỗi sản phẩm là một lựa chọn có chủ
              đích.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-white mb-6">
              Sản phẩm
            </h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-white mb-6">
              Hỗ trợ
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-white mb-6">
              Liên hệ
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">
                  123 Nguyễn Huệ, Quận 1
                  <br />
                  TP. Hồ Chí Minh
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-accent flex-shrink-0" />
                <a
                  href="tel:+84901234567"
                  className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                >
                  0901 234 567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-accent flex-shrink-0" />
                <a
                  href="mailto:hello@minimal.vn"
                  className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                >
                  hello@minimal.vn
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 border border-white/10">
              <p className="text-xs text-white/50 leading-relaxed">
                Giờ làm việc: Thứ 2 - Thứ 7
                <br />
                8:00 - 21:00
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-container mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} MINIMAL. Bảo lưu mọi quyền.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-white/40 hover:text-white/60 transition-colors duration-300"
            >
              Chính sách bảo mật
            </Link>
            <Link
              href="/terms"
              className="text-xs text-white/40 hover:text-white/60 transition-colors duration-300"
            >
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
