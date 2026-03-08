import Image from 'next/image'
import Link from 'next/link'
import { mockCollections } from '@/lib/mockData'

export default function FeaturedCollections() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-secondary mb-3">
            Danh mục
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-primary">
            Bộ sưu tập nổi bật
          </h2>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockCollections.map((collection) => (
            <Link
              key={collection.id}
              href={`/products?category=${collection.slug}`}
              className="group block relative overflow-hidden"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={collection.imageUrl || ''}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500" />

                {/* Collection Info Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="font-display text-3xl font-light text-white tracking-wide mb-2">
                    {collection.name}
                  </p>
                  <p className="text-xs tracking-[0.2em] uppercase text-white/80 mb-4">
                    {collection.description}
                  </p>
                  <div className="border border-white/60 px-5 py-2">
                    <span className="text-xs tracking-[0.2em] uppercase text-white">
                      Xem thêm
                    </span>
                  </div>
                </div>

                {/* Static Label */}
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-primary/70 to-transparent group-hover:opacity-0 transition-opacity duration-500">
                  <p className="font-display text-2xl font-light text-white">
                    {collection.name}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
