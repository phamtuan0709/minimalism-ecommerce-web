import type {
  DashboardStats,
  Product,
  Order,
  Customer,
  Staff,
  Voucher,
  Banner,
  Collection,
  Review,
  RMA,
  ProductVariant,
} from '@/types';

// ─── Customers ───────────────────────────────────────────────────────────────

export const mockCustomers: Customer[] = [
  {
    id: 'c1', accountId: 'a1', name: 'Nguyễn Thị Lan', email: 'lan.nguyen@gmail.com',
    phone: '0901234567', ordersCount: 8, totalSpent: 4800000, createdAt: '2024-09-15T10:00:00Z',
  },
  {
    id: 'c2', accountId: 'a2', name: 'Trần Minh Tuấn', email: 'tuan.tran@gmail.com',
    phone: '0912345678', ordersCount: 3, totalSpent: 1350000, createdAt: '2024-10-02T09:00:00Z',
  },
  {
    id: 'c3', accountId: 'a3', name: 'Lê Thị Hương', email: 'huong.le@yahoo.com',
    phone: '0923456789', ordersCount: 12, totalSpent: 9600000, createdAt: '2024-08-20T14:00:00Z',
  },
  {
    id: 'c4', accountId: 'a4', name: 'Phạm Văn Đức', email: 'duc.pham@gmail.com',
    phone: '0934567890', ordersCount: 5, totalSpent: 2250000, createdAt: '2024-11-01T08:00:00Z',
  },
  {
    id: 'c5', accountId: 'a5', name: 'Võ Thị Mai', email: 'mai.vo@hotmail.com',
    phone: '0945678901', ordersCount: 2, totalSpent: 890000, createdAt: '2024-12-05T11:00:00Z',
  },
  {
    id: 'c6', accountId: 'a6', name: 'Đặng Quốc Bảo', email: 'bao.dang@gmail.com',
    phone: '0956789012', ordersCount: 15, totalSpent: 12400000, createdAt: '2024-07-10T16:00:00Z',
  },
  {
    id: 'c7', accountId: 'a7', name: 'Ngô Thị Thu', email: 'thu.ngo@gmail.com',
    phone: '0967890123', ordersCount: 7, totalSpent: 5600000, createdAt: '2024-09-28T10:00:00Z',
  },
  {
    id: 'c8', accountId: 'a8', name: 'Bùi Văn Khoa', email: 'khoa.bui@gmail.com',
    phone: '0978901234', ordersCount: 1, totalSpent: 450000, createdAt: '2025-01-03T09:00:00Z',
  },
  {
    id: 'c9', accountId: 'a9', name: 'Hồ Thị Ngọc', email: 'ngoc.ho@gmail.com',
    phone: '0989012345', ordersCount: 6, totalSpent: 3200000, createdAt: '2024-10-15T13:00:00Z',
  },
  {
    id: 'c10', accountId: 'a10', name: 'Phan Minh Hoàng', email: 'hoang.phan@gmail.com',
    phone: '0990123456', ordersCount: 4, totalSpent: 1980000, createdAt: '2024-11-20T15:00:00Z',
  },
];

// ─── Products ─────────────────────────────────────────────────────────────────

export const mockProducts: Product[] = [
  {
    id: 'p1', name: 'Áo Linen Trắng Cổ Tròn', slug: 'ao-linen-trang-co-tron',
    description: 'Áo linen chất lượng cao, mang lại cảm giác thoáng mát và thanh lịch.',
    material: 'Linen 100%', categoryId: 'cat1',
    category: { id: 'cat1', name: 'Áo', slug: 'ao' },
    basePrice: 650000, salePrice: 520000, status: 'ACTIVE', isFeatured: true, isFlashSale: false,
    createdAt: '2025-01-10T08:00:00Z',
    images: [
      { id: 'img1', url: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400', altText: 'Áo Linen Trắng', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v1', color: 'Trắng', size: 'S', sku: 'ALT-W-S', stock: 15 },
      { id: 'v2', color: 'Trắng', size: 'M', sku: 'ALT-W-M', stock: 22 },
      { id: 'v3', color: 'Trắng', size: 'L', sku: 'ALT-W-L', stock: 18 },
    ],
  },
  {
    id: 'p2', name: 'Quần Culotte Beige', slug: 'quan-culotte-beige',
    description: 'Quần culotte form rộng, thoải mái và thời trang.',
    material: 'Cotton 80% Spandex 20%', categoryId: 'cat2',
    category: { id: 'cat2', name: 'Quần', slug: 'quan' },
    basePrice: 780000, status: 'ACTIVE', isFeatured: true, isFlashSale: true,
    createdAt: '2025-01-12T09:00:00Z',
    images: [
      { id: 'img2', url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400', altText: 'Quần Culotte Beige', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v4', color: 'Beige', size: 'S', sku: 'QCB-B-S', stock: 10 },
      { id: 'v5', color: 'Beige', size: 'M', sku: 'QCB-B-M', stock: 14 },
      { id: 'v6', color: 'Đen', size: 'M', sku: 'QCB-D-M', stock: 8 },
    ],
  },
  {
    id: 'p3', name: 'Váy Midi Floral Nhẹ', slug: 'vay-midi-floral-nhe',
    description: 'Váy midi họa tiết hoa nhẹ nhàng, phù hợp đi dạo phố và dã ngoại.',
    material: 'Viscose 100%', categoryId: 'cat3',
    category: { id: 'cat3', name: 'Váy', slug: 'vay' },
    basePrice: 920000, salePrice: 736000, status: 'ACTIVE', isFeatured: false, isFlashSale: true,
    createdAt: '2025-01-14T10:00:00Z',
    images: [
      { id: 'img3', url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400', altText: 'Váy Midi Floral', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v7', color: 'Xanh hoa', size: 'S', sku: 'VMF-X-S', stock: 6 },
      { id: 'v8', color: 'Xanh hoa', size: 'M', sku: 'VMF-X-M', stock: 9 },
      { id: 'v9', color: 'Hồng hoa', size: 'S', sku: 'VMF-H-S', stock: 5 },
    ],
  },
  {
    id: 'p4', name: 'Áo Blazer Xám Nhạt', slug: 'ao-blazer-xam-nhat',
    description: 'Blazer form chuẩn, chất vải cao cấp, phù hợp công sở và sự kiện.',
    material: 'Polyester 60% Rayon 40%', categoryId: 'cat1',
    category: { id: 'cat1', name: 'Áo', slug: 'ao' },
    basePrice: 1450000, status: 'ACTIVE', isFeatured: true, isFlashSale: false,
    createdAt: '2025-01-16T08:00:00Z',
    images: [
      { id: 'img4', url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400', altText: 'Blazer Xám', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v10', color: 'Xám', size: 'S', sku: 'ABX-X-S', stock: 12 },
      { id: 'v11', color: 'Xám', size: 'M', sku: 'ABX-X-M', stock: 16 },
      { id: 'v12', color: 'Xám', size: 'L', sku: 'ABX-X-L', stock: 10 },
    ],
  },
  {
    id: 'p5', name: 'Quần Jogger Đen', slug: 'quan-jogger-den',
    description: 'Quần jogger vải dày, co giãn tốt, thoải mái mọi hoạt động.',
    material: 'Cotton 90% Elastane 10%', categoryId: 'cat2',
    category: { id: 'cat2', name: 'Quần', slug: 'quan' },
    basePrice: 550000, salePrice: 440000, status: 'ACTIVE', isFeatured: false, isFlashSale: false,
    createdAt: '2025-01-18T09:00:00Z',
    images: [
      { id: 'img5', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', altText: 'Quần Jogger Đen', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v13', color: 'Đen', size: 'S', sku: 'QJD-D-S', stock: 20 },
      { id: 'v14', color: 'Đen', size: 'M', sku: 'QJD-D-M', stock: 25 },
      { id: 'v15', color: 'Xám', size: 'M', sku: 'QJD-X-M', stock: 18 },
    ],
  },
  {
    id: 'p6', name: 'Áo Crop Ribbed', slug: 'ao-crop-ribbed',
    description: 'Áo crop top vải ribbed ôm dáng, mix match đa dạng.',
    material: 'Ribbed Cotton 95%', categoryId: 'cat1',
    category: { id: 'cat1', name: 'Áo', slug: 'ao' },
    basePrice: 380000, status: 'ACTIVE', isFeatured: false, isFlashSale: true,
    createdAt: '2025-01-20T10:00:00Z',
    images: [
      { id: 'img6', url: 'https://images.unsplash.com/photo-1564859227765-c55d38a7a3d3?w=400', altText: 'Áo Crop Ribbed', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v16', color: 'Kem', size: 'XS', sku: 'ACR-K-XS', stock: 3 },
      { id: 'v17', color: 'Kem', size: 'S', sku: 'ACR-K-S', stock: 8 },
      { id: 'v18', color: 'Hồng', size: 'S', sku: 'ACR-H-S', stock: 11 },
    ],
  },
  {
    id: 'p7', name: 'Đầm Suông Dài Tay', slug: 'dam-suong-dai-tay',
    description: 'Đầm suông dài tay phong cách tối giản, dễ phối đồ.',
    material: 'Modal 100%', categoryId: 'cat3',
    category: { id: 'cat3', name: 'Váy', slug: 'vay' },
    basePrice: 1100000, status: 'ACTIVE', isFeatured: true, isFlashSale: false,
    createdAt: '2025-01-22T08:00:00Z',
    images: [
      { id: 'img7', url: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400', altText: 'Đầm Suông', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v19', color: 'Đen', size: 'S', sku: 'DST-D-S', stock: 7 },
      { id: 'v20', color: 'Đen', size: 'M', sku: 'DST-D-M', stock: 9 },
      { id: 'v21', color: 'Navy', size: 'M', sku: 'DST-N-M', stock: 5 },
    ],
  },
  {
    id: 'p8', name: 'Áo Sơ Mi Kẻ Sọc', slug: 'ao-so-mi-ke-soc',
    description: 'Sơ mi kẻ sọc classic, vải lụa mềm mịn.',
    material: 'Silk 70% Cotton 30%', categoryId: 'cat1',
    category: { id: 'cat1', name: 'Áo', slug: 'ao' },
    basePrice: 720000, salePrice: 580000, status: 'DRAFT', isFeatured: false, isFlashSale: false,
    createdAt: '2025-01-24T09:00:00Z',
    images: [
      { id: 'img8', url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400', altText: 'Sơ mi kẻ sọc', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v22', color: 'Xanh sọc', size: 'S', sku: 'ASS-X-S', stock: 0 },
      { id: 'v23', color: 'Xanh sọc', size: 'M', sku: 'ASS-X-M', stock: 4 },
    ],
  },
  {
    id: 'p9', name: 'Quần Wide-leg Trắng', slug: 'quan-wide-leg-trang',
    description: 'Quần wide-leg form dài, tôn dáng.',
    material: 'Linen 55% Cotton 45%', categoryId: 'cat2',
    category: { id: 'cat2', name: 'Quần', slug: 'quan' },
    basePrice: 850000, status: 'ACTIVE', isFeatured: false, isFlashSale: false,
    createdAt: '2025-01-26T10:00:00Z',
    images: [
      { id: 'img9', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400', altText: 'Quần Wide-leg', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v24', color: 'Trắng', size: 'S', sku: 'QWT-T-S', stock: 13 },
      { id: 'v25', color: 'Trắng', size: 'M', sku: 'QWT-T-M', stock: 17 },
      { id: 'v26', color: 'Trắng', size: 'L', sku: 'QWT-T-L', stock: 11 },
    ],
  },
  {
    id: 'p10', name: 'Áo Knit Tay Dài', slug: 'ao-knit-tay-dai',
    description: 'Áo len đan tay dài ôm body, giữ ấm hiệu quả.',
    material: 'Wool Blend 60%', categoryId: 'cat1',
    category: { id: 'cat1', name: 'Áo', slug: 'ao' },
    basePrice: 980000, status: 'ACTIVE', isFeatured: false, isFlashSale: false,
    createdAt: '2025-02-01T08:00:00Z',
    images: [
      { id: 'img10', url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400', altText: 'Áo Knit', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v27', color: 'Be', size: 'S', sku: 'AKT-B-S', stock: 8 },
      { id: 'v28', color: 'Be', size: 'M', sku: 'AKT-B-M', stock: 12 },
      { id: 'v29', color: 'Nâu', size: 'M', sku: 'AKT-N-M', stock: 6 },
    ],
  },
  {
    id: 'p11', name: 'Set Đồ Bo Hai Dây', slug: 'set-do-bo-hai-day',
    description: 'Set áo hai dây và quần short vải bo, năng động trẻ trung.',
    material: 'Ribbed Cotton 95%', categoryId: 'cat4',
    category: { id: 'cat4', name: 'Set đồ', slug: 'set-do' },
    basePrice: 680000, salePrice: 544000, status: 'ACTIVE', isFeatured: true, isFlashSale: true,
    createdAt: '2025-02-05T09:00:00Z',
    images: [
      { id: 'img11', url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400', altText: 'Set Bo', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v30', color: 'Hồng', size: 'XS', sku: 'SBH-H-XS', stock: 10 },
      { id: 'v31', color: 'Hồng', size: 'S', sku: 'SBH-H-S', stock: 14 },
      { id: 'v32', color: 'Trắng', size: 'S', sku: 'SBH-T-S', stock: 9 },
    ],
  },
  {
    id: 'p12', name: 'Váy Pleated Midi Đen', slug: 'vay-pleated-midi-den',
    description: 'Váy xếp ly midi màu đen sang trọng, dễ phối đồ.',
    material: 'Polyester 100%', categoryId: 'cat3',
    category: { id: 'cat3', name: 'Váy', slug: 'vay' },
    basePrice: 760000, status: 'INACTIVE', isFeatured: false, isFlashSale: false,
    createdAt: '2025-02-08T10:00:00Z',
    images: [
      { id: 'img12', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', altText: 'Váy Pleated', isPrimary: true, sortOrder: 0 },
    ],
    variants: [
      { id: 'v33', color: 'Đen', size: 'S', sku: 'VPD-D-S', stock: 0 },
      { id: 'v34', color: 'Đen', size: 'M', sku: 'VPD-D-M', stock: 2 },
    ],
  },
];

// ─── Orders ───────────────────────────────────────────────────────────────────

export const mockOrders: Order[] = [
  {
    id: 'ORD-001', customerId: 'c1', customer: mockCustomers[0], status: 'DELIVERED',
    subtotal: 1170000, discount: 0, shippingFee: 30000, total: 1200000,
    paymentMethod: 'COD', shippingName: 'Nguyễn Thị Lan', shippingPhone: '0901234567',
    shippingAddress: '123 Nguyễn Huệ', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-06-01T10:00:00Z', updatedAt: '2025-06-04T14:00:00Z',
    items: [
      { id: 'oi1', quantity: 1, price: 650000, productName: 'Áo Linen Trắng Cổ Tròn', variantInfo: 'Trắng / M' },
      { id: 'oi2', quantity: 1, price: 520000, productName: 'Quần Culotte Beige', variantInfo: 'Beige / S' },
    ],
    payment: { status: 'VERIFIED', amount: 1200000 },
  },
  {
    id: 'ORD-002', customerId: 'c2', customer: mockCustomers[1], status: 'SHIPPING',
    subtotal: 780000, discount: 0, shippingFee: 25000, total: 805000,
    paymentMethod: 'BANK_TRANSFER', shippingName: 'Trần Minh Tuấn', shippingPhone: '0912345678',
    shippingAddress: '45 Lê Lợi', shippingCity: 'Hà Nội',
    createdAt: '2025-06-20T09:00:00Z', updatedAt: '2025-06-21T11:00:00Z',
    items: [
      { id: 'oi3', quantity: 1, price: 780000, productName: 'Quần Culotte Beige', variantInfo: 'Đen / M' },
    ],
    payment: { status: 'VERIFIED', amount: 805000 },
  },
  {
    id: 'ORD-003', customerId: 'c3', customer: mockCustomers[2], status: 'PENDING',
    subtotal: 920000, discount: 100000, shippingFee: 30000, total: 850000,
    paymentMethod: 'MOMO', shippingName: 'Lê Thị Hương', shippingPhone: '0923456789',
    shippingAddress: '78 Phạm Ngũ Lão', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-07-01T08:00:00Z', updatedAt: '2025-07-01T08:00:00Z',
    items: [
      { id: 'oi4', quantity: 1, price: 920000, productName: 'Váy Midi Floral Nhẹ', variantInfo: 'Xanh hoa / S' },
    ],
    payment: { status: 'PENDING', amount: 850000 },
  },
  {
    id: 'ORD-004', customerId: 'c4', customer: mockCustomers[3], status: 'CONFIRMED',
    subtotal: 2450000, discount: 0, shippingFee: 0, total: 2450000,
    paymentMethod: 'BANK_TRANSFER', shippingName: 'Phạm Văn Đức', shippingPhone: '0934567890',
    shippingAddress: '12 Trần Hưng Đạo', shippingCity: 'Đà Nẵng',
    createdAt: '2025-06-28T14:00:00Z', updatedAt: '2025-06-29T09:00:00Z',
    items: [
      { id: 'oi5', quantity: 1, price: 1450000, productName: 'Áo Blazer Xám Nhạt', variantInfo: 'Xám / M' },
      { id: 'oi6', quantity: 2, price: 500000, productName: 'Quần Jogger Đen', variantInfo: 'Đen / M' },
    ],
    payment: { status: 'PENDING', amount: 2450000 },
  },
  {
    id: 'ORD-005', customerId: 'c5', customer: mockCustomers[4], status: 'CANCELLED',
    subtotal: 380000, discount: 0, shippingFee: 25000, total: 405000,
    paymentMethod: 'COD', shippingName: 'Võ Thị Mai', shippingPhone: '0945678901',
    shippingAddress: '56 Hoàng Diệu', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-06-15T11:00:00Z', updatedAt: '2025-06-16T10:00:00Z',
    items: [
      { id: 'oi7', quantity: 1, price: 380000, productName: 'Áo Crop Ribbed', variantInfo: 'Kem / S' },
    ],
  },
  {
    id: 'ORD-006', customerId: 'c6', customer: mockCustomers[5], status: 'PREPARING',
    subtotal: 1100000, discount: 0, shippingFee: 30000, total: 1130000,
    paymentMethod: 'COD', shippingName: 'Đặng Quốc Bảo', shippingPhone: '0956789012',
    shippingAddress: '89 Nguyễn Văn Cừ', shippingCity: 'Hà Nội',
    createdAt: '2025-07-01T15:00:00Z', updatedAt: '2025-07-02T08:00:00Z',
    items: [
      { id: 'oi8', quantity: 1, price: 1100000, productName: 'Đầm Suông Dài Tay', variantInfo: 'Đen / M' },
    ],
  },
  {
    id: 'ORD-007', customerId: 'c7', customer: mockCustomers[6], status: 'RETURNED',
    subtotal: 720000, discount: 0, shippingFee: 25000, total: 745000,
    paymentMethod: 'BANK_TRANSFER', shippingName: 'Ngô Thị Thu', shippingPhone: '0967890123',
    shippingAddress: '34 Lý Thường Kiệt', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-05-20T09:00:00Z', updatedAt: '2025-05-28T14:00:00Z',
    items: [
      { id: 'oi9', quantity: 1, price: 720000, productName: 'Áo Sơ Mi Kẻ Sọc', variantInfo: 'Xanh sọc / M' },
    ],
    payment: { status: 'REFUNDED', amount: 745000 },
  },
  {
    id: 'ORD-008', customerId: 'c8', customer: mockCustomers[7], status: 'PENDING',
    subtotal: 850000, discount: 50000, shippingFee: 30000, total: 830000,
    paymentMethod: 'BANK_TRANSFER', shippingName: 'Bùi Văn Khoa', shippingPhone: '0978901234',
    shippingAddress: '67 Pasteur', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-07-02T10:00:00Z', updatedAt: '2025-07-02T10:00:00Z',
    items: [
      { id: 'oi10', quantity: 1, price: 850000, productName: 'Quần Wide-leg Trắng', variantInfo: 'Trắng / S' },
    ],
    payment: { status: 'PENDING', amount: 830000, evidence: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200' },
  },
  {
    id: 'ORD-009', customerId: 'c9', customer: mockCustomers[8], status: 'DELIVERED',
    subtotal: 1960000, discount: 200000, shippingFee: 0, total: 1760000,
    paymentMethod: 'MOMO', shippingName: 'Hồ Thị Ngọc', shippingPhone: '0989012345',
    shippingAddress: '99 Điện Biên Phủ', shippingCity: 'Hà Nội',
    createdAt: '2025-06-10T13:00:00Z', updatedAt: '2025-06-14T16:00:00Z',
    items: [
      { id: 'oi11', quantity: 1, price: 980000, productName: 'Áo Knit Tay Dài', variantInfo: 'Be / M' },
      { id: 'oi12', quantity: 1, price: 980000, productName: 'Áo Knit Tay Dài', variantInfo: 'Nâu / M' },
    ],
    payment: { status: 'VERIFIED', amount: 1760000 },
  },
  {
    id: 'ORD-010', customerId: 'c10', customer: mockCustomers[9], status: 'CONFIRMED',
    subtotal: 680000, discount: 0, shippingFee: 25000, total: 705000,
    paymentMethod: 'COD', shippingName: 'Phan Minh Hoàng', shippingPhone: '0990123456',
    shippingAddress: '23 Nguyễn Thị Minh Khai', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-06-30T11:00:00Z', updatedAt: '2025-07-01T09:00:00Z',
    items: [
      { id: 'oi13', quantity: 1, price: 680000, productName: 'Set Đồ Bo Hai Dây', variantInfo: 'Hồng / S' },
    ],
  },
  {
    id: 'ORD-011', customerId: 'c1', customer: mockCustomers[0], status: 'SHIPPING',
    subtotal: 1450000, discount: 145000, shippingFee: 30000, total: 1335000,
    paymentMethod: 'BANK_TRANSFER', shippingName: 'Nguyễn Thị Lan', shippingPhone: '0901234567',
    shippingAddress: '123 Nguyễn Huệ', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-07-01T16:00:00Z', updatedAt: '2025-07-02T09:00:00Z',
    items: [
      { id: 'oi14', quantity: 1, price: 1450000, productName: 'Áo Blazer Xám Nhạt', variantInfo: 'Xám / S' },
    ],
    payment: { status: 'VERIFIED', amount: 1335000 },
  },
  {
    id: 'ORD-012', customerId: 'c3', customer: mockCustomers[2], status: 'PENDING',
    subtotal: 544000, discount: 0, shippingFee: 25000, total: 569000,
    paymentMethod: 'COD', shippingName: 'Lê Thị Hương', shippingPhone: '0923456789',
    shippingAddress: '78 Phạm Ngũ Lão', shippingCity: 'TP. Hồ Chí Minh',
    createdAt: '2025-07-02T14:00:00Z', updatedAt: '2025-07-02T14:00:00Z',
    items: [
      { id: 'oi15', quantity: 1, price: 544000, productName: 'Set Đồ Bo Hai Dây', variantInfo: 'Trắng / S' },
    ],
  },
  {
    id: 'ORD-013', customerId: 'c6', customer: mockCustomers[5], status: 'DELIVERED',
    subtotal: 2200000, discount: 0, shippingFee: 0, total: 2200000,
    paymentMethod: 'BANK_TRANSFER', shippingName: 'Đặng Quốc Bảo', shippingPhone: '0956789012',
    shippingAddress: '89 Nguyễn Văn Cừ', shippingCity: 'Hà Nội',
    createdAt: '2025-05-25T10:00:00Z', updatedAt: '2025-05-30T14:00:00Z',
    items: [
      { id: 'oi16', quantity: 2, price: 1100000, productName: 'Đầm Suông Dài Tay', variantInfo: 'Đen / M' },
    ],
    payment: { status: 'VERIFIED', amount: 2200000 },
  },
  {
    id: 'ORD-014', customerId: 'c2', customer: mockCustomers[1], status: 'SHIPPING',
    subtotal: 650000, discount: 0, shippingFee: 30000, total: 680000,
    paymentMethod: 'COD', shippingName: 'Trần Minh Tuấn', shippingPhone: '0912345678',
    shippingAddress: '45 Lê Lợi', shippingCity: 'Hà Nội',
    createdAt: '2025-06-25T08:00:00Z', updatedAt: '2025-06-26T10:00:00Z',
    items: [
      { id: 'oi17', quantity: 1, price: 650000, productName: 'Áo Linen Trắng Cổ Tròn', variantInfo: 'Trắng / L' },
    ],
  },
  {
    id: 'ORD-015', customerId: 'c4', customer: mockCustomers[3], status: 'CONFIRMED',
    subtotal: 1100000, discount: 0, shippingFee: 30000, total: 1130000,
    paymentMethod: 'BANK_TRANSFER', shippingName: 'Phạm Văn Đức', shippingPhone: '0934567890',
    shippingAddress: '12 Trần Hưng Đạo', shippingCity: 'Đà Nẵng',
    createdAt: '2025-07-02T16:00:00Z', updatedAt: '2025-07-02T16:30:00Z',
    items: [
      { id: 'oi18', quantity: 1, price: 1100000, productName: 'Đầm Suông Dài Tay', variantInfo: 'Navy / M' },
    ],
    payment: { status: 'PENDING', amount: 1130000 },
  },
];

// ─── Staff ────────────────────────────────────────────────────────────────────

export const mockStaff: Staff[] = [
  {
    id: 's1', accountId: 'sa1', name: 'Phạm Minh Tuấn', email: 'admin@minimal.vn',
    phone: '0901000001', role: 'ADMIN',
    permissions: ['products', 'orders', 'customers', 'staff', 'reports', 'marketing'],
    isActive: true, createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 's2', accountId: 'sa2', name: 'Nguyễn Thúy Linh', email: 'linh.nguyen@minimal.vn',
    phone: '0901000002', role: 'STAFF',
    permissions: ['products', 'orders', 'customers'],
    isActive: true, createdAt: '2024-03-15T08:00:00Z',
  },
  {
    id: 's3', accountId: 'sa3', name: 'Trần Hữu Dũng', email: 'dung.tran@minimal.vn',
    phone: '0901000003', role: 'STAFF',
    permissions: ['orders'],
    isActive: true, createdAt: '2024-04-10T09:00:00Z',
  },
  {
    id: 's4', accountId: 'sa4', name: 'Lê Thanh Hà', email: 'ha.le@minimal.vn',
    phone: '0901000004', role: 'STAFF',
    permissions: ['products', 'marketing'],
    isActive: false, createdAt: '2024-05-20T08:00:00Z',
  },
  {
    id: 's5', accountId: 'sa5', name: 'Vũ Thị Phương', email: 'phuong.vu@minimal.vn',
    phone: '0901000005', role: 'STAFF',
    permissions: ['customers', 'orders', 'reports'],
    isActive: true, createdAt: '2024-06-01T09:00:00Z',
  },
  {
    id: 's6', accountId: 'sa6', name: 'Đỗ Quang Minh', email: 'minh.do@minimal.vn',
    phone: '0901000006', role: 'STAFF',
    permissions: ['orders'],
    isActive: true, createdAt: '2024-07-15T08:00:00Z',
  },
];

// ─── Vouchers ─────────────────────────────────────────────────────────────────

export const mockVouchers: Voucher[] = [
  {
    id: 'v1', code: 'WELCOME10', type: 'PERCENTAGE', value: 10,
    minOrder: 500000, maxUses: 100, usedCount: 34,
    isActive: true, expiresAt: '2025-12-31T23:59:59Z', createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'v2', code: 'SUMMER50K', type: 'FIXED', value: 50000,
    minOrder: 300000, maxUses: 200, usedCount: 112,
    isActive: true, expiresAt: '2025-08-31T23:59:59Z', createdAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'v3', code: 'FLASH20', type: 'PERCENTAGE', value: 20,
    minOrder: 800000, maxUses: 50, usedCount: 50,
    isActive: false, expiresAt: '2025-07-01T00:00:00Z', createdAt: '2025-06-20T00:00:00Z',
  },
  {
    id: 'v4', code: 'LOYALTY100K', type: 'FIXED', value: 100000,
    minOrder: 1000000, maxUses: undefined, usedCount: 23,
    isActive: true, createdAt: '2025-03-01T00:00:00Z',
  },
  {
    id: 'v5', code: 'NEWCUST15', type: 'PERCENTAGE', value: 15,
    minOrder: 400000, maxUses: 500, usedCount: 78,
    isActive: true, expiresAt: '2025-12-31T23:59:59Z', createdAt: '2025-01-15T00:00:00Z',
  },
  {
    id: 'v6', code: 'FREESHIP', type: 'FIXED', value: 30000,
    minOrder: 200000, maxUses: 1000, usedCount: 445,
    isActive: true, expiresAt: '2025-09-30T23:59:59Z', createdAt: '2025-05-01T00:00:00Z',
  },
];

// ─── Banners ──────────────────────────────────────────────────────────────────

export const mockBanners: Banner[] = [
  {
    id: 'b1', title: 'Summer Collection 2025', position: 1,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
    linkUrl: '/collections/summer-2025', isActive: true, createdAt: '2025-05-01T00:00:00Z',
  },
  {
    id: 'b2', title: 'Flash Sale Cuối Tuần', position: 2,
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
    linkUrl: '/sale', isActive: true, createdAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'b3', title: 'New Arrivals - Minimal Essentials', position: 3,
    imageUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200',
    linkUrl: '/new-arrivals', isActive: true, createdAt: '2025-06-15T00:00:00Z',
  },
  {
    id: 'b4', title: 'Áo Len Mùa Thu', position: 4,
    imageUrl: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=1200',
    isActive: false, createdAt: '2025-07-01T00:00:00Z',
  },
];

// ─── Collections ──────────────────────────────────────────────────────────────

export const mockCollections: Collection[] = [
  {
    id: 'col1', name: 'Summer Essentials', slug: 'summer-essentials',
    imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600',
    description: 'Bộ sưu tập mùa hè nhẹ nhàng và thoáng mát.',
    isActive: true, sortOrder: 1, createdAt: '2025-05-01T00:00:00Z',
  },
  {
    id: 'col2', name: 'Office Chic', slug: 'office-chic',
    imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600',
    description: 'Trang phục công sở thanh lịch và hiện đại.',
    isActive: true, sortOrder: 2, createdAt: '2025-04-15T00:00:00Z',
  },
  {
    id: 'col3', name: 'Minimal Monochrome', slug: 'minimal-monochrome',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600',
    description: 'Phong cách tối giản với gam màu trung tính.',
    isActive: true, sortOrder: 3, createdAt: '2025-03-01T00:00:00Z',
  },
  {
    id: 'col4', name: 'Weekend Casual', slug: 'weekend-casual',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
    description: 'Thoải mái, năng động cho những ngày cuối tuần.',
    isActive: true, sortOrder: 4, createdAt: '2025-02-01T00:00:00Z',
  },
  {
    id: 'col5', name: 'Autumn Layers', slug: 'autumn-layers',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
    description: 'Phong cách layering cho mùa thu.',
    isActive: false, sortOrder: 5, createdAt: '2025-07-01T00:00:00Z',
  },
];

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const mockReviews: Review[] = [
  {
    id: 'r1', customerId: 'c1', productId: 'p1',
    customer: { name: 'Nguyễn Thị Lan' }, product: { name: 'Áo Linen Trắng Cổ Tròn' },
    rating: 5, title: 'Chất vải rất đẹp!',
    content: 'Mình rất hài lòng với sản phẩm. Vải linen mềm mại, không bị nhăn nhiều, mặc rất thoáng.',
    status: 'APPROVED', createdAt: '2025-06-15T10:00:00Z',
  },
  {
    id: 'r2', customerId: 'c2', productId: 'p2',
    customer: { name: 'Trần Minh Tuấn' }, product: { name: 'Quần Culotte Beige' },
    rating: 4, title: 'Đẹp, hơi dài một chút',
    content: 'Quần đẹp, chất tốt nhưng mình thấy hơi dài, cần sửa một chút. Nhìn chung ổn.',
    status: 'APPROVED', createdAt: '2025-06-22T09:00:00Z',
  },
  {
    id: 'r3', customerId: 'c3', productId: 'p3',
    customer: { name: 'Lê Thị Hương' }, product: { name: 'Váy Midi Floral Nhẹ' },
    rating: 2, title: 'Màu khác so với ảnh',
    content: 'Màu sắc thực tế đậm hơn trên web khá nhiều. Hơi thất vọng.',
    status: 'PENDING', createdAt: '2025-07-01T14:00:00Z',
  },
  {
    id: 'r4', customerId: 'c4', productId: 'p4',
    customer: { name: 'Phạm Văn Đức' }, product: { name: 'Áo Blazer Xám Nhạt' },
    rating: 5, title: 'Chuẩn đỉnh',
    content: 'Blazer đẹp xuất sắc, đúng form chuẩn, chất vải cao cấp. Sẽ mua thêm.',
    status: 'APPROVED', createdAt: '2025-07-02T11:00:00Z',
  },
  {
    id: 'r5', customerId: 'c5', productId: 'p5',
    customer: { name: 'Võ Thị Mai' }, product: { name: 'Quần Jogger Đen' },
    rating: 3, title: 'Bình thường',
    content: 'Chất ổn, không quá đặc biệt nhưng mặc thoải mái.',
    status: 'APPROVED', createdAt: '2025-06-18T16:00:00Z',
  },
  {
    id: 'r6', customerId: 'c6', productId: 'p7',
    customer: { name: 'Đặng Quốc Bảo' }, product: { name: 'Đầm Suông Dài Tay' },
    rating: 5, title: 'Mua làm quà tặng',
    content: 'Mua tặng bạn gái, chị ấy rất thích. Sản phẩm đẹp, đóng gói cẩn thận.',
    status: 'PENDING', createdAt: '2025-07-02T13:00:00Z',
  },
  {
    id: 'r7', customerId: 'c7', productId: 'p8',
    customer: { name: 'Ngô Thị Thu' }, product: { name: 'Áo Sơ Mi Kẻ Sọc' },
    rating: 1, title: 'Giao hàng chậm, hàng lỗi',
    content: 'Đường may bị lỗi ở tay áo. Đã liên hệ shop để đổi hàng.',
    status: 'REJECTED', createdAt: '2025-05-28T10:00:00Z',
  },
  {
    id: 'r8', customerId: 'c9', productId: 'p10',
    customer: { name: 'Hồ Thị Ngọc' }, product: { name: 'Áo Knit Tay Dài' },
    rating: 4, title: 'Ấm và đẹp',
    content: 'Áo giữ ấm tốt, màu be rất đẹp. Chất liệu thoải mái, không gây ngứa.',
    status: 'PENDING', createdAt: '2025-06-20T09:00:00Z',
  },
];

// ─── RMAs ─────────────────────────────────────────────────────────────────────

export const mockRMAs: RMA[] = [
  {
    id: 'rma1', customerId: 'c3', orderId: 'ORD-007', customer: mockCustomers[2],
    order: { id: 'ORD-007', total: 745000 },
    reason: 'Lỗi sản phẩm', description: 'Đường may bị lỗi ở tay áo phải.',
    status: 'APPROVED', adminNote: 'Đã gửi sản phẩm thay thế.',
    createdAt: '2025-05-25T10:00:00Z',
  },
  {
    id: 'rma2', customerId: 'c5', orderId: 'ORD-005', customer: mockCustomers[4],
    order: { id: 'ORD-005', total: 405000 },
    reason: 'Sai size', description: 'Đặt size S nhưng nhận được size M.',
    status: 'PENDING', createdAt: '2025-06-17T11:00:00Z',
  },
  {
    id: 'rma3', customerId: 'c7', orderId: 'ORD-007', customer: mockCustomers[6],
    order: { id: 'ORD-007', total: 745000 },
    reason: 'Không vừa', description: 'Sản phẩm không đúng như mô tả.',
    status: 'COMPLETED', adminNote: 'Đã hoàn tiền đầy đủ.',
    createdAt: '2025-05-22T09:00:00Z',
  },
  {
    id: 'rma4', customerId: 'c1', orderId: 'ORD-001', customer: mockCustomers[0],
    order: { id: 'ORD-001', total: 1200000 },
    reason: 'Màu khác so với ảnh', description: 'Màu thực tế đậm hơn trên website.',
    status: 'REJECTED', adminNote: 'Màu sắc có thể khác do ánh sáng chụp ảnh.',
    createdAt: '2025-06-08T14:00:00Z',
  },
  {
    id: 'rma5', customerId: 'c2', orderId: 'ORD-002', customer: mockCustomers[1],
    order: { id: 'ORD-002', total: 805000 },
    reason: 'Sản phẩm hư hỏng', description: 'Cúc áo bị gãy khi nhận hàng.',
    status: 'PENDING', createdAt: '2025-06-23T16:00:00Z',
  },
];

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export const mockDashboardStats: DashboardStats = {
  revenueThisMonth: 48750000,
  revenueGrowth: 12.5,
  newOrders: 87,
  ordersGrowth: 8.3,
  totalProducts: 12,
  totalCustomers: 10,
  revenueChart: [
    { month: 'Th1', revenue: 28000000, orders: 52 },
    { month: 'Th2', revenue: 34500000, orders: 61 },
    { month: 'Th3', revenue: 31200000, orders: 58 },
    { month: 'Th4', revenue: 39800000, orders: 74 },
    { month: 'Th5', revenue: 43100000, orders: 80 },
    { month: 'Th6', revenue: 52400000, orders: 96 },
    { month: 'Th7', revenue: 48750000, orders: 87 },
  ],
  recentOrders: mockOrders.slice(0, 4),
  topProducts: [
    { name: 'Áo Blazer Xám Nhạt', count: 28, revenue: 40600000 },
    { name: 'Đầm Suông Dài Tay', count: 24, revenue: 26400000 },
    { name: 'Quần Culotte Beige', count: 35, revenue: 27300000 },
    { name: 'Áo Linen Trắng Cổ Tròn', count: 42, revenue: 27300000 },
    { name: 'Set Đồ Bo Hai Dây', count: 31, revenue: 21080000 },
  ],
};

// ─── Inventory ────────────────────────────────────────────────────────────────

export const mockInventory: (ProductVariant & {
  productName: string;
  productId: string;
  imageUrl: string;
})[] = [
  { id: 'v1', productId: 'p1', productName: 'Áo Linen Trắng Cổ Tròn', imageUrl: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=80', color: 'Trắng', size: 'S', sku: 'ALT-W-S', stock: 15 },
  { id: 'v2', productId: 'p1', productName: 'Áo Linen Trắng Cổ Tròn', imageUrl: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=80', color: 'Trắng', size: 'M', sku: 'ALT-W-M', stock: 22 },
  { id: 'v3', productId: 'p1', productName: 'Áo Linen Trắng Cổ Tròn', imageUrl: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=80', color: 'Trắng', size: 'L', sku: 'ALT-W-L', stock: 18 },
  { id: 'v4', productId: 'p2', productName: 'Quần Culotte Beige', imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=80', color: 'Beige', size: 'S', sku: 'QCB-B-S', stock: 10 },
  { id: 'v5', productId: 'p2', productName: 'Quần Culotte Beige', imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=80', color: 'Beige', size: 'M', sku: 'QCB-B-M', stock: 14 },
  { id: 'v6', productId: 'p2', productName: 'Quần Culotte Beige', imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=80', color: 'Đen', size: 'M', sku: 'QCB-D-M', stock: 3 },
  { id: 'v7', productId: 'p3', productName: 'Váy Midi Floral Nhẹ', imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=80', color: 'Xanh hoa', size: 'S', sku: 'VMF-X-S', stock: 6 },
  { id: 'v8', productId: 'p3', productName: 'Váy Midi Floral Nhẹ', imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=80', color: 'Xanh hoa', size: 'M', sku: 'VMF-X-M', stock: 9 },
  { id: 'v9', productId: 'p3', productName: 'Váy Midi Floral Nhẹ', imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=80', color: 'Hồng hoa', size: 'S', sku: 'VMF-H-S', stock: 0 },
  { id: 'v10', productId: 'p4', productName: 'Áo Blazer Xám Nhạt', imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=80', color: 'Xám', size: 'S', sku: 'ABX-X-S', stock: 12 },
  { id: 'v11', productId: 'p4', productName: 'Áo Blazer Xám Nhạt', imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=80', color: 'Xám', size: 'M', sku: 'ABX-X-M', stock: 16 },
  { id: 'v12', productId: 'p4', productName: 'Áo Blazer Xám Nhạt', imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=80', color: 'Xám', size: 'L', sku: 'ABX-X-L', stock: 2 },
  { id: 'v16', productId: 'p6', productName: 'Áo Crop Ribbed', imageUrl: 'https://images.unsplash.com/photo-1564859227765-c55d38a7a3d3?w=80', color: 'Kem', size: 'XS', sku: 'ACR-K-XS', stock: 3 },
  { id: 'v17', productId: 'p6', productName: 'Áo Crop Ribbed', imageUrl: 'https://images.unsplash.com/photo-1564859227765-c55d38a7a3d3?w=80', color: 'Kem', size: 'S', sku: 'ACR-K-S', stock: 8 },
  { id: 'v18', productId: 'p6', productName: 'Áo Crop Ribbed', imageUrl: 'https://images.unsplash.com/photo-1564859227765-c55d38a7a3d3?w=80', color: 'Hồng', size: 'S', sku: 'ACR-H-S', stock: 11 },
  { id: 'v22', productId: 'p8', productName: 'Áo Sơ Mi Kẻ Sọc', imageUrl: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=80', color: 'Xanh sọc', size: 'S', sku: 'ASS-X-S', stock: 0 },
  { id: 'v23', productId: 'p8', productName: 'Áo Sơ Mi Kẻ Sọc', imageUrl: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=80', color: 'Xanh sọc', size: 'M', sku: 'ASS-X-M', stock: 4 },
  { id: 'v33', productId: 'p12', productName: 'Váy Pleated Midi Đen', imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=80', color: 'Đen', size: 'S', sku: 'VPD-D-S', stock: 0 },
  { id: 'v34', productId: 'p12', productName: 'Váy Pleated Midi Đen', imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=80', color: 'Đen', size: 'M', sku: 'VPD-D-M', stock: 2 },
  { id: 'v30', productId: 'p11', productName: 'Set Đồ Bo Hai Dây', imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=80', color: 'Hồng', size: 'XS', sku: 'SBH-H-XS', stock: 10 },
];
