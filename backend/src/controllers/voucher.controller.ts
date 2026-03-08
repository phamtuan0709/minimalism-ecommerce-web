import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { AppError } from '../middleware/error.middleware';

export const validateVoucher = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { code, orderAmount } = req.body;

    if (!code) {
      throw new AppError('Voucher code is required', 400);
    }

    const voucher = await prisma.voucher.findUnique({ where: { code } });

    if (!voucher) {
      throw new AppError('Voucher not found', 404);
    }

    if (!voucher.isActive) {
      throw new AppError('Voucher is no longer active', 400);
    }

    if (voucher.expiresAt && voucher.expiresAt < new Date()) {
      throw new AppError('Voucher has expired', 400);
    }

    if (voucher.maxUses !== null && voucher.usedCount >= voucher.maxUses) {
      throw new AppError('Voucher has reached maximum uses', 400);
    }

    const amount = orderAmount ? Number(orderAmount) : 0;

    if (voucher.minOrder && amount < Number(voucher.minOrder)) {
      throw new AppError(`Minimum order amount for this voucher is ${voucher.minOrder} VND`, 400);
    }

    let discountAmount = 0;
    if (voucher.type === 'PERCENTAGE') {
      discountAmount = Math.floor((amount * Number(voucher.value)) / 100);
    } else {
      discountAmount = Math.min(Number(voucher.value), amount);
    }

    res.json({
      success: true,
      data: {
        id: voucher.id,
        code: voucher.code,
        type: voucher.type,
        value: voucher.value,
        minOrder: voucher.minOrder,
        discountAmount,
        expiresAt: voucher.expiresAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
