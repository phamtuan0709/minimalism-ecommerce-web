import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';

export const getVouchers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { page = '1', limit = '10', search, isActive } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const where: Record<string, unknown> = {};

    if (search) {
      where.code = { contains: search };
    }

    if (isActive !== undefined) {
      where.isActive = isActive === 'true';
    }

    const [vouchers, total] = await Promise.all([
      prisma.voucher.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: { select: { orders: true } },
        },
      }),
      prisma.voucher.count({ where }),
    ]);

    res.json({
      success: true,
      data: vouchers,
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

export const createVoucher = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { code, type, value, minOrder, maxUses, isActive = true, expiresAt } = req.body;

    if (!code || !type || value === undefined) {
      throw new AppError('Code, type and value are required', 400);
    }

    const validTypes = ['PERCENTAGE', 'FIXED'];
    if (!validTypes.includes(type)) {
      throw new AppError('Type must be PERCENTAGE or FIXED', 400);
    }

    if (type === 'PERCENTAGE' && (Number(value) < 0 || Number(value) > 100)) {
      throw new AppError('Percentage value must be between 0 and 100', 400);
    }

    const existing = await prisma.voucher.findUnique({ where: { code } });
    if (existing) {
      throw new AppError('Voucher code already exists', 400);
    }

    const voucher = await prisma.voucher.create({
      data: {
        code: code.toUpperCase(),
        type,
        value: Number(value),
        minOrder: minOrder ? Number(minOrder) : null,
        maxUses: maxUses ? parseInt(maxUses) : null,
        isActive: Boolean(isActive),
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      },
    });

    res.status(201).json({
      success: true,
      data: voucher,
    });
  } catch (error) {
    next(error);
  }
};

export const updateVoucher = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { code, type, value, minOrder, maxUses, isActive, expiresAt } = req.body;

    const voucher = await prisma.voucher.findUnique({ where: { id } });
    if (!voucher) {
      throw new AppError('Voucher not found', 404);
    }

    if (code && code !== voucher.code) {
      const existing = await prisma.voucher.findFirst({
        where: { code: code.toUpperCase(), NOT: { id } },
      });
      if (existing) {
        throw new AppError('Voucher code already exists', 400);
      }
    }

    const updateData: Record<string, unknown> = {};
    if (code !== undefined) updateData.code = code.toUpperCase();
    if (type !== undefined) updateData.type = type;
    if (value !== undefined) updateData.value = Number(value);
    if (minOrder !== undefined) updateData.minOrder = minOrder !== null ? Number(minOrder) : null;
    if (maxUses !== undefined) updateData.maxUses = maxUses !== null ? parseInt(maxUses) : null;
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);
    if (expiresAt !== undefined) updateData.expiresAt = expiresAt ? new Date(expiresAt) : null;

    const updated = await prisma.voucher.update({
      where: { id },
      data: updateData,
    });

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteVoucher = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const voucher = await prisma.voucher.findUnique({ where: { id } });
    if (!voucher) {
      throw new AppError('Voucher not found', 404);
    }

    const ordersUsingVoucher = await prisma.order.count({ where: { voucherId: id } });
    if (ordersUsingVoucher > 0) {
      throw new AppError('Cannot delete voucher that has been used in orders', 400);
    }

    await prisma.voucher.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Voucher deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const toggleActive = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const voucher = await prisma.voucher.findUnique({ where: { id } });
    if (!voucher) {
      throw new AppError('Voucher not found', 404);
    }

    const updated = await prisma.voucher.update({
      where: { id },
      data: { isActive: !voucher.isActive },
    });

    res.json({
      success: true,
      data: updated,
      message: `Voucher ${updated.isActive ? 'activated' : 'deactivated'} successfully`,
    });
  } catch (error) {
    next(error);
  }
};
