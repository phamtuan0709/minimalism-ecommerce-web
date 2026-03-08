import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

export const getProductReviews = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { productId } = req.params;
    const { page = '1', limit = '10' } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    const [reviews, total, avgRating] = await Promise.all([
      prisma.review.findMany({
        where: { productId, status: 'APPROVED' },
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { name: true, avatar: true } },
        },
      }),
      prisma.review.count({ where: { productId, status: 'APPROVED' } }),
      prisma.review.aggregate({
        where: { productId, status: 'APPROVED' },
        _avg: { rating: true },
        _count: { rating: true },
      }),
    ]);

    const ratingDistribution = await prisma.review.groupBy({
      by: ['rating'],
      where: { productId, status: 'APPROVED' },
      _count: { rating: true },
    });

    res.json({
      success: true,
      data: reviews,
      stats: {
        avgRating: avgRating._avg.rating || 0,
        totalReviews: total,
        ratingDistribution: ratingDistribution.reduce(
          (acc, item) => ({ ...acc, [item.rating]: item._count.rating }),
          {} as Record<number, number>
        ),
      },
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

export const createReview = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { productId } = req.params;
    const { rating, title, content } = req.body;

    if (!rating || !content) {
      throw new AppError('Rating and content are required', 400);
    }

    if (rating < 1 || rating > 5) {
      throw new AppError('Rating must be between 1 and 5', 400);
    }

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    const hasPurchased = await prisma.orderItem.findFirst({
      where: {
        variant: { productId },
        order: {
          customerId: customer.id,
          status: { in: ['DELIVERED'] },
        },
      },
    });

    if (!hasPurchased) {
      throw new AppError('You can only review products you have purchased and received', 403);
    }

    const existingReview = await prisma.review.findFirst({
      where: { customerId: customer.id, productId },
    });

    if (existingReview) {
      throw new AppError('You have already reviewed this product', 400);
    }

    const review = await prisma.review.create({
      data: {
        customerId: customer.id,
        productId,
        rating: parseInt(rating),
        title: title || null,
        content,
        status: 'PENDING',
      },
      include: {
        customer: { select: { name: true, avatar: true } },
      },
    });

    res.status(201).json({
      success: true,
      data: review,
      message: 'Review submitted successfully and is pending approval',
    });
  } catch (error) {
    next(error);
  }
};
