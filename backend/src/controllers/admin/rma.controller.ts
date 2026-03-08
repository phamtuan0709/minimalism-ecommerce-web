import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';

export const getRMAs = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { page = '1', limit = '15', status } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const where: Record<string, unknown> = {};
    if (status) {
      where.status = status;
    }

    const [rmas, total] = await Promise.all([
      prisma.rMA.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { id: true, name: true, phone: true } },
          order: {
            select: {
              id: true,
              total: true,
              status: true,
              createdAt: true,
              items: {
                include: {
                  variant: {
                    include: {
                      product: { select: { name: true } },
                    },
                  },
                },
              },
            },
          },
        },
      }),
      prisma.rMA.count({ where }),
    ]);

    res.json({
      success: true,
      data: rmas,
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

export const getRMA = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const rma = await prisma.rMA.findUnique({
      where: { id },
      include: {
        customer: {
          include: {
            account: { select: { email: true } },
          },
        },
        order: {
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
          },
        },
      },
    });

    if (!rma) {
      throw new AppError('RMA not found', 404);
    }

    res.json({
      success: true,
      data: rma,
    });
  } catch (error) {
    next(error);
  }
};

export const updateRMAStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, adminNote } = req.body;

    const validStatuses = ['APPROVED', 'REJECTED', 'COMPLETED'];
    if (!status || !validStatuses.includes(status)) {
      throw new AppError('Invalid RMA status. Must be APPROVED, REJECTED, or COMPLETED', 400);
    }

    const rma = await prisma.rMA.findUnique({ where: { id } });
    if (!rma) {
      throw new AppError('RMA not found', 404);
    }

    if (rma.status === 'COMPLETED' || rma.status === 'REJECTED') {
      throw new AppError('Cannot update a completed or rejected RMA', 400);
    }

    const updated = await prisma.rMA.update({
      where: { id },
      data: {
        status,
        adminNote: adminNote || rma.adminNote,
      },
      include: {
        customer: { select: { name: true } },
        order: { select: { id: true, total: true } },
      },
    });

    res.json({
      success: true,
      data: updated,
      message: `RMA status updated to ${status}`,
    });
  } catch (error) {
    next(error);
  }
};
