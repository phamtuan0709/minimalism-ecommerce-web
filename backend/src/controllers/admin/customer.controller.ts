import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';

export const getCustomers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { page = '1', limit = '15', search } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { phone: { contains: search } },
        { account: { email: { contains: search } } },
      ];
    }

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          account: {
            select: { id: true, email: true, isActive: true, createdAt: true },
          },
          _count: { select: { orders: true, reviews: true } },
        },
      }),
      prisma.customer.count({ where }),
    ]);

    res.json({
      success: true,
      data: customers,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        account: {
          select: { id: true, email: true, role: true, isActive: true, createdAt: true },
        },
        addresses: true,
        _count: { select: { orders: true, reviews: true, wishlists: true } },
      },
    });

    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const totalSpent = await prisma.order.aggregate({
      where: { customerId: id, status: 'DELIVERED' },
      _sum: { total: true },
    });

    res.json({
      success: true,
      data: {
        ...customer,
        totalSpent: totalSpent._sum.total || 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomerOrders = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { page = '1', limit = '10' } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where: { customerId: id },
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          items: {
            include: {
              variant: {
                include: {
                  product: {
                    include: { images: { where: { isPrimary: true }, take: 1 } },
                  },
                },
              },
            },
          },
          payment: true,
          voucher: { select: { code: true } },
        },
      }),
      prisma.order.count({ where: { customerId: id } }),
    ]);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};
