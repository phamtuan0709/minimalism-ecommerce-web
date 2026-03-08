import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';

export const getReviews = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { page = '1', limit = '15', status, productId } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const where: Record<string, unknown> = {};

    if (status) {
      where.status = status;
    }

    if (productId) {
      where.productId = productId;
    }

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { id: true, name: true, avatar: true } },
          product: {
            select: {
              id: true,
              name: true,
              slug: true,
              images: { where: { isPrimary: true }, take: 1 },
            },
          },
        },
      }),
      prisma.review.count({ where }),
    ]);

    res.json({
      success: true,
      data: reviews,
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

export const approveReview = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const review = await prisma.review.findUnique({ where: { id } });
    if (!review) {
      throw new AppError('Review not found', 404);
    }

    if (review.status === 'APPROVED') {
      throw new AppError('Review is already approved', 400);
    }

    const updated = await prisma.review.update({
      where: { id },
      data: { status: 'APPROVED' },
      include: {
        customer: { select: { name: true } },
        product: { select: { name: true } },
      },
    });

    res.json({
      success: true,
      data: updated,
      message: 'Review approved successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const rejectReview = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const review = await prisma.review.findUnique({ where: { id } });
    if (!review) {
      throw new AppError('Review not found', 404);
    }

    if (review.status === 'REJECTED') {
      throw new AppError('Review is already rejected', 400);
    }

    const updated = await prisma.review.update({
      where: { id },
      data: { status: 'REJECTED' },
      include: {
        customer: { select: { name: true } },
        product: { select: { name: true } },
      },
    });

    res.json({
      success: true,
      data: updated,
      message: 'Review rejected successfully',
    });
  } catch (error) {
    next(error);
  }
};
