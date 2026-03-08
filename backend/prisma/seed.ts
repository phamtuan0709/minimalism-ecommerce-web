import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

async function main() {
  console.log('Starting seed...');

  // Clean up existing data in dependency order
  console.log('Cleaning existing data...');
  await prisma.collectionProduct.deleteMany();
  await prisma.rMA.deleteMany();
  await prisma.review.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderStatusHistory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.address.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.account.deleteMany();
  await prisma.category.deleteMany();
  await prisma.voucher.deleteMany();
  await prisma.banner.deleteMany();
  await prisma.collection.deleteMany();
  console.log('Cleaned.');

  // ============================================================
  // ACCOUNTS & PROFILES
  // ============================================================
  console.log('Creating admin account...');
  const adminAccount = await prisma.account.create({
    data: {
      email: 'admin@minimal.vn',
      password: await hashPassword('Admin@123'),
      role: 'ADMIN',
      isActive: true,
      staff: {
        create: {
          name: 'Super Admin',
          phone: '0901234567',
          permissions: ['all'],
        },
      },
    },
  });
  console.log(`Admin created: ${adminAccount.email}`);

  console.log('Creating test customer account...');
  const customerAccount = await prisma.account.create({
    data: {
      email: 'test@minimal.vn',
      password: await hashPassword('Test@123'),
      role: 'CUSTOMER',
      isActive: true,
      customer: {
        create: {
          name: 'Nguyen Van Test',
          phone: '0909876543',
          dob: new Date('1995-06-15'),
        },
      },
    },
    include: { customer: true },
  });
  console.log(`Customer created: ${customerAccount.email}`);

  // ============================================================
  // CATEGORIES
  // ============================================================
  console.log('Creating categories...');
  const catAo = await prisma.category.create({
    data: { name: 'Áo', slug: 'ao' },
  });
  const catQuanVay = await prisma.category.create({
    data: { name: 'Quần & Váy', slug: 'quan-vay' },
  });
  const catAoKhoac = await prisma.category.create({
    data: { name: 'Áo khoác', slug: 'ao-khoac' },
  });
  console.log('Categories created.');

  // ============================================================
  // HELPER: Generate variants
  // ============================================================
  const colorCodeMap: Record<string, string> = {
    'Trắng': 'TRANG',
    'Đen': 'DEN',
    'Be': 'BE',
    'Xám': 'XAM',
    'Nâu': 'NAU',
  };

  function buildVariants(
    prefix: string,
    colors: string[],
    sizes: string[],
    stockRange: [number, number] = [15, 25]
  ) {
    const variants: { color: string; size: string; sku: string; stock: number }[] = [];
    colors.forEach((color) => {
      sizes.forEach((size) => {
        const colorCode = colorCodeMap[color] || color.toUpperCase().replace(/\s/g, '');
        variants.push({
          color,
          size,
          sku: `${prefix}-${colorCode}-${size}`,
          stock: Math.floor(Math.random() * (stockRange[1] - stockRange[0] + 1)) + stockRange[0],
        });
      });
    });
    return variants;
  }

  // ============================================================
  // PRODUCTS
  // ============================================================
  console.log('Creating products...');

  // 1. Áo Sơ Mi Linen
  const p1 = await prisma.product.create({
    data: {
      name: 'Áo Sơ Mi Linen',
      slug: 'ao-so-mi-linen',
      description: 'Áo sơ mi làm từ vải linen tự nhiên 100%, thoáng mát và thân thiện với môi trường. Phù hợp cho mọi dịp từ công sở đến dạo phố.',
      material: 'Linen 100%',
      categoryId: catAo.id,
      basePrice: 1290000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('AO-SM-01', ['Trắng', 'Be', 'Xám'], ['S', 'M', 'L', 'XL']),
      },
    },
  });

  // 2. Quần Tây Slim Fit
  const p2 = await prisma.product.create({
    data: {
      name: 'Quần Tây Slim Fit',
      slug: 'quan-tay-slim-fit',
      description: 'Quần tây dáng slim fit thanh lịch, chất liệu cao cấp ít nhăn. Thiết kế tối giản phù hợp với phong cách công sở.',
      material: 'Polyester 65%, Viscose 35%',
      categoryId: catQuanVay.id,
      basePrice: 890000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('QT-SF-02', ['Đen', 'Xám', 'Be'], ['S', 'M', 'L', 'XL']),
      },
    },
  });

  // 3. Váy Midi Elegant
  const p3 = await prisma.product.create({
    data: {
      name: 'Váy Midi Elegant',
      slug: 'vay-midi-elegant',
      description: 'Váy midi thanh lịch với thiết kế tinh tế, phù hợp cho các buổi tiệc hoặc sự kiện trang trọng. Chất liệu mềm mại, thoáng mát.',
      material: 'Satin',
      categoryId: catQuanVay.id,
      basePrice: 1590000,
      salePrice: 1272000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: true,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('VME-03', ['Đen', 'Trắng', 'Be'], ['XS', 'S', 'M', 'L']),
      },
    },
  });

  // 4. Blazer Cổ Điển
  const p4 = await prisma.product.create({
    data: {
      name: 'Blazer Cổ Điển',
      slug: 'blazer-co-dien',
      description: 'Blazer cổ điển với đường cắt may hoàn hảo, tạo dáng thanh mảnh và chuyên nghiệp. Phù hợp cả trang phục công sở và dạo phố.',
      material: 'Wool blend',
      categoryId: catAoKhoac.id,
      basePrice: 2190000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('BLZ-CD-04', ['Đen', 'Xám', 'Be'], ['S', 'M', 'L', 'XL']),
      },
    },
  });

  // 5. Áo Len Cashmere
  const p5 = await prisma.product.create({
    data: {
      name: 'Áo Len Cashmere',
      slug: 'ao-len-cashmere',
      description: 'Áo len cashmere cao cấp, mềm mại và ấm áp. Sản phẩm mang lại cảm giác sang trọng, phù hợp mặc vào mùa đông.',
      material: 'Cashmere 100%',
      categoryId: catAo.id,
      basePrice: 1790000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('AO-LC-05', ['Trắng', 'Be', 'Xám', 'Đen'], ['XS', 'S', 'M', 'L']),
      },
    },
  });

  // 6. Chân Váy Chữ A
  const p6 = await prisma.product.create({
    data: {
      name: 'Chân Váy Chữ A',
      slug: 'chan-vay-chu-a',
      description: 'Chân váy chữ A thanh lịch và năng động, dễ phối đồ. Thiết kế tối giản phù hợp với nhiều phong cách.',
      material: 'Cotton 95%, Spandex 5%',
      categoryId: catQuanVay.id,
      basePrice: 690000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1546213290-e1b492ab3eee?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1546213290-e1b492ab3eee?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('CVA-06', ['Đen', 'Trắng', 'Be'], ['XS', 'S', 'M', 'L', 'XL']),
      },
    },
  });

  // 7. Áo Khoác Trench Coat
  const p7 = await prisma.product.create({
    data: {
      name: 'Áo Khoác Trench Coat',
      slug: 'ao-khoac-trench-coat',
      description: 'Áo khoác trench coat kinh điển, thiết kế sang trọng và đẳng cấp. Phù hợp với mọi dịp từ công sở đến dạo phố.',
      material: 'Cotton 60%, Polyester 40%',
      categoryId: catAoKhoac.id,
      basePrice: 3290000,
      salePrice: 2632000,
      status: 'ACTIVE',
      isFeatured: true,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('AK-TC-07', ['Be', 'Đen', 'Xám'], ['S', 'M', 'L', 'XL']),
      },
    },
  });

  // 8. Áo Thun Pima Cotton
  const p8 = await prisma.product.create({
    data: {
      name: 'Áo Thun Pima Cotton',
      slug: 'ao-thun-pima-cotton',
      description: 'Áo thun từ cotton pima cao cấp, mềm mại và bền màu. Thiết kế đơn giản, dễ phối đồ cho phong cách hàng ngày.',
      material: 'Pima Cotton 100%',
      categoryId: catAo.id,
      basePrice: 490000,
      status: 'ACTIVE',
      isFeatured: true,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1594938298603-b8968f35ce96?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1594938298603-b8968f35ce96?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('AT-PC-08', ['Trắng', 'Đen', 'Be', 'Xám'], ['XS', 'S', 'M', 'L', 'XL']),
      },
    },
  });

  // 9. Quần Jogger Linen
  const p9 = await prisma.product.create({
    data: {
      name: 'Quần Jogger Linen',
      slug: 'quan-jogger-linen',
      description: 'Quần jogger vải linen thoáng mát, phù hợp cho cả thể thao nhẹ và mặc hàng ngày. Phong cách tối giản và thoải mái.',
      material: 'Linen 80%, Cotton 20%',
      categoryId: catQuanVay.id,
      basePrice: 790000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1485218126466-34e6392ec754?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1485218126466-34e6392ec754?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('QJ-LN-09', ['Đen', 'Xám', 'Be'], ['S', 'M', 'L', 'XL']),
      },
    },
  });

  // 10. Đầm Wrap Dress
  const p10 = await prisma.product.create({
    data: {
      name: 'Đầm Wrap Dress',
      slug: 'dam-wrap-dress',
      description: 'Đầm wrap dress thiết kế quyến rũ và thanh lịch, tôn lên đường cong tự nhiên. Phù hợp cho các buổi tiệc và dạo phố.',
      material: 'Viscose 100%',
      categoryId: catQuanVay.id,
      basePrice: 1590000,
      salePrice: 1272000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: true,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('DW-10', ['Đen', 'Be', 'Trắng'], ['XS', 'S', 'M', 'L']),
      },
    },
  });

  // 11. Áo Khoác Wool
  const p11 = await prisma.product.create({
    data: {
      name: 'Áo Khoác Wool',
      slug: 'ao-khoac-wool',
      description: 'Áo khoác wool cao cấp với thiết kế đơn giản mà tinh tế. Giữ ấm tốt và phù hợp phong cách tối giản hiện đại.',
      material: 'Wool 70%, Polyester 30%',
      categoryId: catAoKhoac.id,
      basePrice: 2890000,
      status: 'ACTIVE',
      isFeatured: true,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('AK-WL-11', ['Đen', 'Nâu', 'Xám'], ['S', 'M', 'L', 'XL']),
      },
    },
  });

  // 12. Quần Tây Wide Leg
  const p12 = await prisma.product.create({
    data: {
      name: 'Quần Tây Wide Leg',
      slug: 'quan-tay-wide-leg',
      description: 'Quần tây dáng wide leg sang trọng và thời thượng. Thiết kế ống rộng tạo vóc dáng cao và thanh thoát.',
      material: 'Polyester 60%, Rayon 40%',
      categoryId: catQuanVay.id,
      basePrice: 990000,
      status: 'ACTIVE',
      isFeatured: false,
      isFlashSale: false,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800', isPrimary: false, sortOrder: 1 },
        ],
      },
      variants: {
        create: buildVariants('QT-WL-12', ['Đen', 'Xám', 'Be'], ['XS', 'S', 'M', 'L', 'XL']),
      },
    },
  });

  console.log('Products created.');

  // ============================================================
  // VOUCHERS
  // ============================================================
  console.log('Creating vouchers...');
  await prisma.voucher.createMany({
    data: [
      {
        code: 'MINIMAL20',
        type: 'PERCENTAGE',
        value: 20,
        minOrder: 500000,
        maxUses: 200,
        usedCount: 0,
        isActive: true,
        expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      },
      {
        code: 'SALE15',
        type: 'PERCENTAGE',
        value: 15,
        minOrder: null,
        maxUses: 500,
        usedCount: 0,
        isActive: true,
        expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      },
      {
        code: 'FREESHIP',
        type: 'FIXED',
        value: 30000,
        minOrder: null,
        maxUses: null,
        usedCount: 0,
        isActive: true,
        expiresAt: null,
      },
    ],
  });
  console.log('Vouchers created.');

  // ============================================================
  // BANNERS
  // ============================================================
  console.log('Creating banners...');
  await prisma.banner.createMany({
    data: [
      {
        title: 'Bộ Sưu Tập Xuân Hè 2026',
        imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200',
        linkUrl: '/collections/xuan-he',
        position: 0,
        isActive: true,
      },
      {
        title: 'Flash Sale - Giảm Đến 20%',
        imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200',
        linkUrl: '/flash-sale',
        position: 1,
        isActive: true,
      },
      {
        title: 'Phong Cách Tối Giản Mỗi Ngày',
        imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
        linkUrl: '/collections/toi-gian',
        position: 2,
        isActive: true,
      },
    ],
  });
  console.log('Banners created.');

  // ============================================================
  // COLLECTIONS
  // ============================================================
  console.log('Creating collections...');

  const col1 = await prisma.collection.create({
    data: {
      name: 'Bộ sưu tập Xuân Hè',
      slug: 'bo-suu-tap-xuan-he',
      imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800',
      description: 'Những thiết kế nhẹ nhàng và tươi mát cho mùa xuân hè 2026.',
      isActive: true,
      sortOrder: 0,
    },
  });

  const col2 = await prisma.collection.create({
    data: {
      name: 'Tối giản mỗi ngày',
      slug: 'toi-gian-moi-ngay',
      imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
      description: 'Trang phục tối giản, thanh lịch cho mọi ngày trong tuần.',
      isActive: true,
      sortOrder: 1,
    },
  });

  const col3 = await prisma.collection.create({
    data: {
      name: 'Athleisure & Casual',
      slug: 'athleisure-casual',
      imageUrl: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800',
      description: 'Phong cách năng động kết hợp giữa thể thao và casual.',
      isActive: true,
      sortOrder: 2,
    },
  });

  // Add products to collections
  await prisma.collectionProduct.createMany({
    data: [
      // Xuan He collection
      { collectionId: col1.id, productId: p1.id, sortOrder: 0 },
      { collectionId: col1.id, productId: p3.id, sortOrder: 1 },
      { collectionId: col1.id, productId: p6.id, sortOrder: 2 },
      { collectionId: col1.id, productId: p10.id, sortOrder: 3 },
      // Toi gian collection
      { collectionId: col2.id, productId: p1.id, sortOrder: 0 },
      { collectionId: col2.id, productId: p2.id, sortOrder: 1 },
      { collectionId: col2.id, productId: p7.id, sortOrder: 2 },
      { collectionId: col2.id, productId: p8.id, sortOrder: 3 },
      { collectionId: col2.id, productId: p11.id, sortOrder: 4 },
      // Athleisure collection
      { collectionId: col3.id, productId: p8.id, sortOrder: 0 },
      { collectionId: col3.id, productId: p9.id, sortOrder: 1 },
      { collectionId: col3.id, productId: p12.id, sortOrder: 2 },
    ],
  });

  console.log('Collections created and products assigned.');

  // ============================================================
  // SAMPLE ADDRESS FOR TEST CUSTOMER
  // ============================================================
  if (customerAccount.customer) {
    await prisma.address.create({
      data: {
        customerId: customerAccount.customer.id,
        fullName: 'Nguyen Van Test',
        phone: '0909876543',
        address: '123 Đường Nguyễn Huệ',
        district: 'Quận 1',
        city: 'TP. Hồ Chí Minh',
        isDefault: true,
      },
    });
    console.log('Sample address created.');
  }

  console.log('\nSeed completed successfully!');
  console.log('================================================');
  console.log('Admin:    admin@minimal.vn  /  Admin@123');
  console.log('Customer: test@minimal.vn   /  Test@123');
  console.log('================================================');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
