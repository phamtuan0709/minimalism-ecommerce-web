import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';
import { hashPassword } from '../../utils/hash';

export const getStaff = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { page = '1', limit = '10', search } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { account: { email: { contains: search } } },
      ];
    }

    const [staff, total] = await Promise.all([
      prisma.staff.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          account: {
            select: { id: true, email: true, role: true, isActive: true, createdAt: true },
          },
        },
      }),
      prisma.staff.count({ where }),
    ]);

    res.json({
      success: true,
      data: staff,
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

export const getStaffMember = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const staff = await prisma.staff.findUnique({
      where: { id },
      include: {
        account: {
          select: { id: true, email: true, role: true, isActive: true, createdAt: true },
        },
      },
    });

    if (!staff) {
      throw new AppError('Staff member not found', 404);
    }

    res.json({
      success: true,
      data: staff,
    });
  } catch (error) {
    next(error);
  }
};

export const createStaff = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password, name, phone, permissions } = req.body;

    if (!email || !password || !name) {
      throw new AppError('Email, password and name are required', 400);
    }

    const existing = await prisma.account.findUnique({ where: { email } });
    if (existing) {
      throw new AppError('Email already registered', 400);
    }

    const hashedPassword = await hashPassword(password);

    const staff = await prisma.staff.create({
      data: {
        name,
        phone: phone || null,
        permissions: permissions || [],
        account: {
          create: {
            email,
            password: hashedPassword,
            role: 'STAFF',
          },
        },
      },
      include: {
        account: {
          select: { id: true, email: true, role: true, isActive: true, createdAt: true },
        },
      },
    });

    res.status(201).json({
      success: true,
      data: staff,
    });
  } catch (error) {
    next(error);
  }
};

export const updateStaff = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, phone, avatar, permissions } = req.body;

    const staff = await prisma.staff.findUnique({ where: { id } });
    if (!staff) {
      throw new AppError('Staff member not found', 404);
    }

    const updated = await prisma.staff.update({
      where: { id },
      data: {
        name: name !== undefined ? name : undefined,
        phone: phone !== undefined ? phone : undefined,
        avatar: avatar !== undefined ? avatar : undefined,
        permissions: permissions !== undefined ? permissions : undefined,
      },
      include: {
        account: {
          select: { id: true, email: true, role: true, isActive: true },
        },
      },
    });

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteStaff = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const staff = await prisma.staff.findUnique({ where: { id } });
    if (!staff) {
      throw new AppError('Staff member not found', 404);
    }

    await prisma.account.delete({ where: { id: staff.accountId } });

    res.json({
      success: true,
      message: 'Staff member deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const toggleActive = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const staff = await prisma.staff.findUnique({
      where: { id },
      include: { account: true },
    });

    if (!staff) {
      throw new AppError('Staff member not found', 404);
    }

    const updated = await prisma.account.update({
      where: { id: staff.accountId },
      data: { isActive: !staff.account.isActive },
      select: { id: true, email: true, isActive: true },
    });

    res.json({
      success: true,
      data: updated,
      message: `Staff member ${updated.isActive ? 'activated' : 'deactivated'} successfully`,
    });
  } catch (error) {
    next(error);
  }
};
