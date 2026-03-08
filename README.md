# MINIMAL — Fashion Store

> Thời trang tối giản cao cấp | Premium Minimalist Fashion

## Cấu trúc dự án

```
fashion-store/
├── backend/            # Express.js REST API     → port 8080
│   ├── prisma/
│   │   ├── schema.prisma    (21 models)
│   │   └── seed.ts          (12 sản phẩm + Unsplash images)
│   └── src/
│       ├── controllers/     (7 public + 11 admin controllers)
│       ├── routes/          (7 public + 11 admin routes)
│       ├── middleware/      (JWT auth, error handler)
│       └── utils/           (jwt, hash, slug)
│
├── client/             # Next.js Storefront       → port 3000
│   └── src/
│       ├── app/
│       │   ├── (shop)/      products, cart, checkout, order-success
│       │   ├── (auth)/      login, register
│       │   └── (account)/   profile, orders, wishlist, returns
│       ├── components/
│       │   ├── home/        HeroBanner, Collections, FlashSale, BestSellers, Newsletter
│       │   ├── layout/      Header, Footer
│       │   ├── product/     ProductCard, QuickViewModal
│       │   └── ui/          CartSidebar
│       ├── hooks/           useCart, useAuth, useWishlist (Zustand)
│       └── lib/             api.ts, utils.ts, mockData.ts
│
├── admin/              # Next.js Admin Dashboard  → port 3001
│   └── src/
│       ├── app/
│       │   ├── login/
│       │   └── (admin)/     dashboard, products, inventory, staff
│       │                    orders, payments, returns, vouchers
│       │                    banners, collections, featured, notifications
│       │                    reports/revenue, reports/wishlist
│       │                    customers, feedback
│       ├── components/
│       │   ├── layout/      Sidebar, Header
│       │   └── ui/          Button, Badge, Modal, Toggle, StatsCard, Spinner
│       ├── hooks/           useAdminAuth (Zustand)
│       └── lib/             api.ts, utils.ts, adminMockData.ts
│
└── _legacy/            # Prototype HTML/CSS/JS gốc (tham khảo)
```

## Khởi động

### Yêu cầu
- Node.js >= 18
- MySQL >= 8.0 đang chạy cục bộ

### Bước 1 — Cấu hình database

```bash
# Tạo database trong MySQL
mysql -u root -p -e "CREATE DATABASE fashion_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

### Bước 2 — Backend

```bash
cd backend
cp .env.example .env
```

Sửa file `.env`:
```
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/fashion_store"
JWT_SECRET="your-super-secret-key-here"
JWT_EXPIRES_IN="7d"
PORT=8080
```

```bash
npm install              # đã cài sẵn nếu theo quy trình này
npx prisma generate
npx prisma migrate dev --name init
npx ts-node prisma/seed.ts
npm run dev
```

API sẽ chạy tại **http://localhost:8080**

### Bước 3 — Client (Storefront)

```bash
cd client
npm install              # đã cài sẵn
npm run dev
```

Truy cập: **http://localhost:3000**

### Bước 4 — Admin Dashboard

```bash
cd admin
npm install              # đã cài sẵn
npm run dev
```

Truy cập: **http://localhost:3001**

### Hoặc chạy tất cả cùng lúc (từ thư mục gốc)

```bash
npm install   # cài concurrently
npm run dev   # chạy backend + client + admin song song
```

## Tài khoản mặc định (sau khi seed)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@minimal.vn | Admin@123 |
| Customer | test@minimal.vn | Test@123 |

## Tech Stack

| Layer | Công nghệ |
|-------|-----------|
| Frontend Client | Next.js 14, TypeScript, Tailwind CSS, Framer Motion |
| Frontend Admin | Next.js 14, TypeScript, Tailwind CSS, Recharts |
| State Management | Zustand + TanStack Query |
| Forms | React Hook Form + Zod |
| Backend | Node.js, Express.js, TypeScript |
| ORM | Prisma |
| Database | MySQL |
| Auth | JWT + bcryptjs |
| Images | Unsplash (URL-based, không cần API key) |

## Design System

### Client
- **Primary font**: Cormorant Garamond (serif, editorial) + Inter
- **Background**: `#FAFAF8` (ấm)
- **Foreground**: `#1C1C1A` (charcoal ấm)
- **Accent**: `#C5A882` (vàng đồng)
- **Sharp corners** — không border-radius
- **Animations**: Framer Motion stagger, overlay reveals

### Admin
- **Sidebar**: `#1C1C1A` tối với nav links trắng/mờ
- **Background**: `#F5F5F3`
- **Accent active**: `#C5A882` (border trái + màu text)
- **Charts**: Recharts — BarChart và LineChart doanh thu

## API Endpoints tóm tắt

```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me

GET  /api/products              ?category&search&sort&page&limit&minPrice&maxPrice
GET  /api/products/:slug
GET  /api/categories
GET  /api/products/featured
GET  /api/products/flash-sale

GET|POST|PUT|DELETE /api/cart/items

POST /api/orders
GET  /api/orders
GET  /api/orders/:id
POST /api/orders/:id/cancel

GET|POST /api/wishlist/:productId

POST /api/vouchers/validate

GET|POST /api/reviews/:productId

# Admin routes (Bearer token, role ADMIN/STAFF)
GET  /api/admin/dashboard
CRUD /api/admin/products
CRUD /api/admin/staff
CRUD /api/admin/orders
CRUD /api/admin/vouchers
CRUD /api/admin/banners
CRUD /api/admin/collections
GET  /api/admin/customers
GET  /api/admin/reports/revenue
GET  /api/admin/reports/wishlist
```
