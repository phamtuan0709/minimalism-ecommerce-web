import { Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

export const getWishlist = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { page = '1', limit = '12' } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const [wishlists, total] = await Promise.all([
      prisma.wishlist.findMany({
        where: { customerId: customer.id },
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          product: {
            include: {
              images: { where: { isPrimary: true }, take: 1 },
              category: true,
              variants: { select: { color: true, size: true, stock: true } },
            },
          },
        },
      }),
      prisma.wishlist.count({ where: { customerId: customer.id } }),
    ]);

    res.json({
      success: true,
      data: wishlists,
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

export const toggleWishlist = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { productId } = req.params;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    const existing = await prisma.wishlist.findUnique({
      where: {
        customerId_productId: {
          customerId: customer.id,
          productId,
        },
      },
    });

    if (existing) {
      await prisma.wishlist.delete({
        where: {
          customerId_productId: {
            customerId: customer.id,
            productId,
          },
        },
      });

      res.json({
        success: true,
        data: { wishlisted: false },
        message: 'Removed from wishlist',
      });
    } else {
      await prisma.wishlist.create({
        data: {
          customerId: customer.id,
          productId,
        },
      });

      res.status(201).json({
        success: true,
        data: { wishlisted: true },
        message: 'Added to wishlist',
      });
    }
  } catch (error) {
    next(error);
  }
};
