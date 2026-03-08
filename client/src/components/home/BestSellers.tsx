import Link from 'next/link'
import { bestSellerProducts } from '@/lib/mockData'
import ProductCard from '@/components/product/ProductCard'

export default function BestSellers() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-container mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-secondary mb-3">
              Được yêu thích nhất
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-primary">
              Bán chạy nhất
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs tracking-[0.2em] uppercase text-secondary hover:text-primary transition-colors duration-300 border-b border-secondary hover:border-primary pb-0.5 self-start sm:self-auto"
          >
            Xem tất cả
          </Link>
        </div>

        {/* Mobile: Horizontal Scroll | Desktop: 4-column Grid */}
        <div className="flex gap-4 overflow-x-auto pb-4 md:hidden scrollbar-hide">
          {bestSellerProducts.slice(0, 6).map((product) => (
            <div key={product.id} className="flex-none w-56">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellerProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} showActions />
          ))}
        </div>
      </div>
    </section>
  )
}
