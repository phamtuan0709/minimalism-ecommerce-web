import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MINIMAL Admin',
  description: 'MINIMAL Fashion Store Admin Dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="bg-[#F5F5F3]">{children}</body>
    </html>
  );
}
