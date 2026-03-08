'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function HeroBanner() {
  return (
    <section className="min-h-[90vh] py-20 flex items-center bg-bg overflow-hidden">
      <div className="max-w-container mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            <motion.p
              variants={itemVariants}
              className="text-xs tracking-[0.3em] uppercase text-secondary mb-6"
            >
              SS 2025 Collection
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl sm:text-6xl xl:text-7xl font-light text-primary leading-[1.1] mb-3"
            >
              Phong cách
              <br />
              tối giản
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-display text-4xl sm:text-5xl xl:text-6xl font-light italic text-accent leading-[1.1] mb-8"
            >
              Vẻ đẹp vượt thời gian
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-secondary text-base leading-relaxed max-w-md mb-10"
            >
              Bộ sưu tập Xuân Hè 2025 — Những thiết kế tối giản, thanh lịch
              được tạo ra từ chất liệu cao cấp. Mỗi chiếc là một lựa chọn có
              chủ đích cho phong cách sống hiện đại.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/products"
                className="inline-block px-8 py-3.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300 text-center"
              >
                Khám phá ngay
              </Link>
              <Link
                href="/products?sort=sale"
                className="inline-block px-8 py-3.5 border border-primary text-primary text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-colors duration-300 text-center"
              >
                Xem ưu đãi
              </Link>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-8 mt-12 pt-8 border-t border-border"
            >
              <div>
                <p className="font-display text-3xl font-light text-primary">
                  500+
                </p>
                <p className="text-xs text-secondary tracking-[0.1em] uppercase mt-1">
                  Sản phẩm
                </p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="font-display text-3xl font-light text-primary">
                  10K+
                </p>
                <p className="text-xs text-secondary tracking-[0.1em] uppercase mt-1">
                  Khách hàng
                </p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="font-display text-3xl font-light text-primary">
                  98%
                </p>
                <p className="text-xs text-secondary tracking-[0.1em] uppercase mt-1">
                  Hài lòng
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85"
                alt="MINIMAL SS 2025 Collection"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 bg-bg/90 backdrop-blur-sm px-5 py-3 border border-border">
                <p className="text-xs tracking-[0.15em] uppercase text-secondary">
                  Bộ sưu tập
                </p>
                <p className="font-display text-lg font-light text-primary mt-0.5">
                  Xuân Hè 2025
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
