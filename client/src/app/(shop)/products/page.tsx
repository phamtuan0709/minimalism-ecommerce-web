'use client'

import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { SlidersHorizontal, X, ChevronDown, ChevronUp } from 'lucide-react'
import { mockProducts } from '@/lib/mockData'
import ProductCard from '@/components/product/ProductCard'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'

const CATEGORIES = [
  { label: 'Áo', value: 'ao' },
  { label: 'Quần & Váy', value: 'quan-vay' },
  { label: 'Áo khoác', value: 'ao-khoac' },
]

const COLORS = [
  { label: 'Trắng', value: 'Trắng', hex: '#FFFFFF' },
  { label: 'Đen', value: 'Đen', hex: '#1C1C1A' },
  { label: 'Be', value: 'Be', hex: '#C5A882' },
  { label: 'Xám', value: 'Xám', hex: '#9CA3AF' },
  { label: 'Hồng pastel', value: 'Hồng pastel', hex: '#FFB5C8' },
  { label: 'Xanh nhạt', value: 'Xanh nhạt', hex: '#B0D4E8' },
]

const SORT_OPTIONS = [
  { label: 'Nổi bật nhất', value: 'featured' },
  { label: 'Mới nhất', value: 'newest' },
  { label: 'Giá thấp đến cao', value: 'price-asc' },
  { label: 'Giá cao đến thấp', value: 'price-desc' },
  { label: 'Đang giảm giá', value: 'sale' },
]

const PAGE_SIZE = 9

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [filterOpen, setFilterOpen] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000000])
  const [sort, setSort] = useState('featured')
  const [currentPage, setCurrentPage] = useState(1)
  const [expandedFilters, setExpandedFilters] = useState({
    category: true,
    color: true,
    price: true,
  })

  // Initialize from URL
  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setSelectedCategories([cat])
    const s = searchParams.get('sort')
    if (s) setSort(s)
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let products: Product[] = [...mockProducts]

    // Filter by category
    if (selectedCategories.length > 0) {
      products = products.filter((p) =>
        selectedCategories.includes(p.category.slug)
      )
    }

    // Filter by color
    if (selectedColors.length > 0) {
      products = products.filter((p) =>
        p.variants.some((v) => selectedColors.includes(v.color))
      )
    }

    // Filter by price
    products = products.filter((p) => {
      const price = p.salePrice ?? p.basePrice
      return price >= priceRange[0] && price <= priceRange[1]
    })

    // Filter by sale
    if (sort === 'sale') {
      products = products.filter((p) => p.salePrice != null)
    }

    // Sort
    switch (sort) {
      case 'price-asc':
        products.sort(
          (a, b) => (a.salePrice ?? a.basePrice) - (b.salePrice ?? b.basePrice)
        )
        break
      case 'price-desc':
        products.sort(
          (a, b) => (b.salePrice ?? b.basePrice) - (a.salePrice ?? a.basePrice)
        )
        break
      case 'featured':
        products.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
        break
      default:
        break
    }

    return products
  }, [selectedCategories, selectedColors, priceRange, sort])

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
    setCurrentPage(1)
  }

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    )
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedColors([])
    setPriceRange([0, 5000000])
    setSort('featured')
    setCurrentPage(1)
  }

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedColors.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 5000000

  const FilterSection = ({
    title,
    filterKey,
    children,
  }: {
    title: string
    filterKey: keyof typeof expandedFilters
    children: React.ReactNode
  }) => (
    <div className="border-b border-border pb-4 mb-4">
      <button
        onClick={() =>
          setExpandedFilters((prev) => ({
            ...prev,
            [filterKey]: !prev[filterKey],
          }))
        }
        className="flex items-center justify-between w-full text-xs tracking-[0.15em] uppercase text-primary mb-3"
      >
        {title}
        {expandedFilters[filterKey] ? (
          <ChevronUp size={14} />
        ) : (
          <ChevronDown size={14} />
        )}
      </button>
      {expandedFilters[filterKey] && children}
    </div>
  )

  return (
    <div className="min-h-screen bg-bg">
      {/* Page Header */}
      <div className="border-b border-border bg-bg">
        <div className="max-w-container mx-auto px-6 py-10">
          <p className="text-xs tracking-[0.3em] uppercase text-secondary mb-2">
            Cửa hàng
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-light text-primary">
            Tất cả sản phẩm
          </h1>
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 py-8">
        {/* Sort Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="lg:hidden flex items-center gap-2 text-xs tracking-[0.1em] uppercase text-secondary hover:text-primary transition-colors border border-border px-4 py-2"
            >
              <SlidersHorizontal size={14} />
              Bộ lọc
              {hasActiveFilters && (
                <span className="bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center">
                  {selectedCategories.length + selectedColors.length}
                </span>
              )}
            </button>
            <p className="text-sm text-secondary">
              <span className="text-primary font-medium">
                {filteredProducts.length}
              </span>{' '}
              sản phẩm
            </p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-secondary hover:text-error transition-colors flex items-center gap-1"
              >
                <X size={12} />
                Xóa bộ lọc
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort"
              className="text-xs tracking-[0.1em] uppercase text-secondary whitespace-nowrap"
            >
              Sắp xếp:
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value)
                setCurrentPage(1)
              }}
              className="text-sm border border-border bg-bg text-primary px-3 py-2 focus:outline-none focus:border-primary cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filter */}
          <aside
            className={cn(
              'w-56 flex-shrink-0',
              'hidden lg:block',
              filterOpen && 'block fixed inset-0 z-50 bg-bg w-72 p-6 overflow-y-auto lg:static lg:p-0 lg:z-auto lg:w-56'
            )}
          >
            {filterOpen && (
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <h2 className="text-xs tracking-[0.2em] uppercase text-primary font-medium">
                  Bộ lọc
                </h2>
                <button onClick={() => setFilterOpen(false)}>
                  <X size={16} className="text-secondary" />
                </button>
              </div>
            )}

            {/* Category Filter */}
            <FilterSection title="Danh mục" filterKey="category">
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <label
                    key={cat.value}
                    className="flex items-center gap-2.5 cursor-pointer group"
                  >
                    <div
                      onClick={() => toggleCategory(cat.value)}
                      className={cn(
                        'w-4 h-4 border flex items-center justify-center cursor-pointer transition-colors',
                        selectedCategories.includes(cat.value)
                          ? 'bg-primary border-primary'
                          : 'border-border group-hover:border-primary'
                      )}
                    >
                      {selectedCategories.includes(cat.value) && (
                        <svg
                          width="10"
                          height="8"
                          viewBox="0 0 10 8"
                          fill="none"
                        >
                          <path
                            d="M1 4L3.5 6.5L9 1"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    <span
                      className="text-sm text-secondary group-hover:text-primary transition-colors cursor-pointer"
                      onClick={() => toggleCategory(cat.value)}
                    >
                      {cat.label}
                    </span>
                  </label>
                ))}
              </div>
            </FilterSection>

            {/* Color Filter */}
            <FilterSection title="Màu sắc" filterKey="color">
              <div className="flex flex-wrap gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => toggleColor(color.value)}
                    title={color.label}
                    className={cn(
                      'w-7 h-7 border-2 transition-all duration-200',
                      selectedColors.includes(color.value)
                        ? 'border-primary scale-110'
                        : 'border-border hover:border-secondary'
                    )}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </FilterSection>

            {/* Price Filter */}
            <FilterSection title="Giá" filterKey="price">
              <div className="space-y-3">
                {[
                  [0, 500000, 'Dưới 500K'],
                  [500000, 1000000, '500K - 1 triệu'],
                  [1000000, 2000000, '1 - 2 triệu'],
                  [2000000, 5000000, 'Trên 2 triệu'],
                ].map(([min, max, label]) => (
                  <button
                    key={String(label)}
                    onClick={() =>
                      setPriceRange([Number(min), Number(max)])
                    }
                    className={cn(
                      'text-sm block w-full text-left transition-colors',
                      priceRange[0] === min && priceRange[1] === max
                        ? 'text-primary font-medium'
                        : 'text-secondary hover:text-primary'
                    )}
                  >
                    {String(label)}
                  </button>
                ))}
                <button
                  onClick={() => setPriceRange([0, 5000000])}
                  className={cn(
                    'text-sm block w-full text-left transition-colors',
                    priceRange[0] === 0 && priceRange[1] === 5000000
                      ? 'text-primary font-medium'
                      : 'text-secondary hover:text-primary'
                  )}
                >
                  Tất cả
                </button>
              </div>
            </FilterSection>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {paginatedProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display text-2xl font-light text-secondary mb-3">
                  Không tìm thấy sản phẩm
                </p>
                <p className="text-sm text-secondary mb-6">
                  Thử thay đổi bộ lọc hoặc tìm kiếm khác
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-primary text-white text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors"
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showActions
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-border text-xs tracking-[0.1em] uppercase text-secondary hover:text-primary hover:border-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Trước
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        'w-9 h-9 text-xs transition-colors',
                        currentPage === page
                          ? 'bg-primary text-white'
                          : 'border border-border text-secondary hover:border-primary hover:text-primary'
                      )}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-border text-xs tracking-[0.1em] uppercase text-secondary hover:text-primary hover:border-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Sau
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
