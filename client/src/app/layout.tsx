import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartSidebar from '@/components/ui/CartSidebar'

export const metadata: Metadata = {
  title: 'MINIMAL — Thời trang tối giản cao cấp',
  description:
    'Khám phá bộ sưu tập thời trang tối giản cao cấp từ MINIMAL. Phong cách thanh lịch, vượt thời gian.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>
        <Providers>
          <Header />
          <main className="pt-16">{children}</main>
          <Footer />
          <CartSidebar />
        </Providers>
      </body>
    </html>
  )
}
