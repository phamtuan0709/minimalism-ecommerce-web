import { Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { signToken } from '../utils/jwt';
import { hashPassword, comparePassword } from '../utils/hash';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

export const register = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password, name, phone } = req.body;

    if (!email || !password || !name) {
      throw new AppError('Email, password and name are required', 400);
    }

    const existing = await prisma.account.findUnique({ where: { email } });
    if (existing) {
      throw new AppError('Email already registered', 400);
    }

    const hashedPassword = await hashPassword(password);

    const account = await prisma.account.create({
      data: {
        email,
        password: hashedPassword,
        role: 'CUSTOMER',
        customer: {
          create: {
            name,
            phone: phone || null,
          },
        },
      },
      include: { customer: true },
    });

    const token = signToken({ accountId: account.id, role: account.role });

    res.status(201).json({
      success: true,
      data: {
        token,
        account: {
          id: account.id,
          email: account.email,
          role: account.role,
          customer: account.customer,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }

    const account = await prisma.account.findUnique({
      where: { email },
      include: {
        customer: true,
        staff: true,
      },
    });

    if (!account) {
      throw new AppError('Invalid credentials', 401);
    }

    if (!account.isActive) {
      throw new AppError('Account is disabled', 403);
    }

    const isPasswordValid = await comparePassword(password, account.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = signToken({ accountId: account.id, role: account.role });

    res.json({
      success: true,
      data: {
        token,
        account: {
          id: account.id,
          email: account.email,
          role: account.role,
          customer: account.customer,
          staff: account.staff,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;

    const account = await prisma.account.findUnique({
      where: { id: accountId },
      include: {
        customer: {
          include: {
            addresses: true,
          },
        },
        staff: true,
      },
    });

    if (!account) {
      throw new AppError('Account not found', 404);
    }

    const { password: _password, ...accountData } = account;

    res.json({
      success: true,
      data: accountData,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { name, phone, dob, avatar } = req.body;

    const account = await prisma.account.findUnique({
      where: { id: accountId },
      include: { customer: true },
    });

    if (!account || !account.customer) {
      throw new AppError('Customer profile not found', 404);
    }

    const updatedCustomer = await prisma.customer.update({
      where: { accountId },
      data: {
        name: name !== undefined ? name : undefined,
        phone: phone !== undefined ? phone : undefined,
        dob: dob ? new Date(dob) : undefined,
        avatar: avatar !== undefined ? avatar : undefined,
      },
    });

    res.json({
      success: true,
      data: updatedCustomer,
    });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      throw new AppError('Current password and new password are required', 400);
    }

    const account = await prisma.account.findUnique({ where: { id: accountId } });

    if (!account) {
      throw new AppError('Account not found', 404);
    }

    const isPasswordValid = await comparePassword(currentPassword, account.password);
    if (!isPasswordValid) {
      throw new AppError('Current password is incorrect', 400);
    }

    if (newPassword.length < 6) {
      throw new AppError('New password must be at least 6 characters', 400);
    }

    const hashedPassword = await hashPassword(newPassword);

    await prisma.account.update({
      where: { id: accountId },
      data: { password: hashedPassword },
    });

    res.json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error) {
    next(error);
  }
};
