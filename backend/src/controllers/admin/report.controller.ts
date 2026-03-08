import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';

export const getRevenueDashboard = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const sevenMonthsAgo = new Date();
    sevenMonthsAgo.setMonth(sevenMonthsAgo.getMonth() - 6);
    sevenMonthsAgo.setDate(1);
    sevenMonthsAgo.setHours(0, 0, 0, 0);

    type MonthlyRevenueRow = { month: string; revenue: string };

    const revenueByMonth = await prisma.$queryRaw<MonthlyRevenueRow[]>`
      SELECT
        DATE_FORMAT(created_at, '%Y-%m') AS month,
        CAST(SUM(total) AS CHAR) AS revenue
      FROM orders
      WHERE status = 'DELIVERED'
        AND created_at >= ${sevenMonthsAgo}
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY month ASC
    `;

    type TopProductRow = { id: string; name: string; slug: string; total_orders: string };

    const topProducts = await prisma.$queryRaw<TopProductRow[]>`
      SELECT
        p.id,
        p.name,
        p.slug,
        CAST(COUNT(oi.id) AS CHAR) AS total_orders
      FROM products p
      JOIN product_variants pv ON pv.product_id = p.id
      JOIN order_items oi ON oi.variant_id = pv.id
      JOIN orders o ON o.id = oi.order_id
      WHERE o.status = 'DELIVERED'
      GROUP BY p.id, p.name, p.slug
      ORDER BY total_orders DESC
      LIMIT 10
    `;

    const recentOrders = await prisma.order.findMany({
      where: { status: { in: ['DELIVERED', 'SHIPPING', 'CONFIRMED', 'PREPARING'] } },
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        customer: { select: { name: true } },
        items: { select: { quantity: true } },
        payment: { select: { status: true } },
      },
    });

    const totalRevenue = await prisma.order.aggregate({
      where: { status: 'DELIVERED' },
      _sum: { total: true },
    });

    res.json({
      success: true,
      data: {
        revenueChart: revenueByMonth,
        topProducts,
        recentOrders,
        totalRevenue: totalRevenue._sum.total || 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getWishlistAnalytics = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    type WishlistRow = { productId: string; name: string; slug: string; wishlist_count: string };

    const mostWishlisted = await prisma.$queryRaw<WishlistRow[]>`
      SELECT
        p.id AS productId,
        p.name,
        p.slug,
        CAST(COUNT(w.id) AS CHAR) AS wishlist_count
      FROM products p
      JOIN wishlists w ON w.product_id = p.id
      GROUP BY p.id, p.name, p.slug
      ORDER BY wishlist_count DESC
      LIMIT 10
    `;

    const totalWishlists = await prisma.wishlist.count();

    const topProductIds = mostWishlisted.map((r) => r.productId);
    const productImages = await prisma.productImage.findMany({
      where: { productId: { in: topProductIds }, isPrimary: true },
      select: { productId: true, url: true },
    });

    const imageMap = productImages.reduce(
      (acc, img) => ({ ...acc, [img.productId]: img.url }),
      {} as Record<string, string>
    );

    const enriched = mostWishlisted.map((p) => ({
      ...p,
      imageUrl: imageMap[p.productId] || null,
    }));

    res.json({
      success: true,
      data: {
        mostWishlisted: enriched,
        totalWishlists,
      },
    });
  } catch (error) {
    next(error);
  }
};
