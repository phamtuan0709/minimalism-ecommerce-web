import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';

export const getDashboard = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const sevenMonthsAgo = new Date();
    sevenMonthsAgo.setMonth(sevenMonthsAgo.getMonth() - 6);
    sevenMonthsAgo.setDate(1);
    sevenMonthsAgo.setHours(0, 0, 0, 0);

    const [
      revenueThisMonth,
      newOrdersThisMonth,
      totalProducts,
      totalCustomers,
      recentOrders,
    ] = await Promise.all([
      prisma.order.aggregate({
        where: {
          status: 'DELIVERED',
          createdAt: { gte: startOfMonth, lte: endOfMonth },
        },
        _sum: { total: true },
      }),
      prisma.order.count({
        where: {
          createdAt: { gte: startOfMonth, lte: endOfMonth },
        },
      }),
      prisma.product.count({ where: { status: 'ACTIVE' } }),
      prisma.customer.count(),
      prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: {
          customer: { select: { name: true } },
          payment: { select: { status: true, method: true } },
          _count: { select: { items: true } },
        },
      }),
    ]);

    type TopProductRow = { id: string; name: string; slug: string; order_count: string };

    const topProducts = await prisma.$queryRaw<TopProductRow[]>`
      SELECT
        p.id,
        p.name,
        p.slug,
        CAST(COUNT(oi.id) AS CHAR) AS order_count
      FROM products p
      JOIN product_variants pv ON pv.product_id = p.id
      JOIN order_items oi ON oi.variant_id = pv.id
      JOIN orders o ON o.id = oi.order_id
      GROUP BY p.id, p.name, p.slug
      ORDER BY order_count DESC
      LIMIT 5
    `;

    type RevenueChartRow = { month: string; revenue: string };

    const revenueChart = await prisma.$queryRaw<RevenueChartRow[]>`
      SELECT
        DATE_FORMAT(created_at, '%Y-%m') AS month,
        CAST(SUM(total) AS CHAR) AS revenue
      FROM orders
      WHERE status = 'DELIVERED'
        AND created_at >= ${sevenMonthsAgo}
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY month ASC
    `;

    const topProductIds = topProducts.map((p) => p.id);
    const productImages = topProductIds.length > 0
      ? await prisma.productImage.findMany({
          where: { productId: { in: topProductIds }, isPrimary: true },
          select: { productId: true, url: true },
        })
      : [];

    const imageMap = productImages.reduce(
      (acc, img) => ({ ...acc, [img.productId]: img.url }),
      {} as Record<string, string>
    );

    const enrichedTopProducts = topProducts.map((p) => ({
      ...p,
      imageUrl: imageMap[p.id] || null,
    }));

    res.json({
      success: true,
      data: {
        kpis: {
          revenueThisMonth: revenueThisMonth._sum.total || 0,
          newOrdersThisMonth,
          totalProducts,
          totalCustomers,
        },
        recentOrders,
        topProducts: enrichedTopProducts,
        revenueChart,
      },
    });
  } catch (error) {
    next(error);
  }
};
