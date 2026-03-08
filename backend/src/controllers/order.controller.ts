import { Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

export const placeOrder = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const {
      shippingName,
      shippingPhone,
      shippingAddress,
      shippingCity,
      paymentMethod,
      voucherCode,
      note,
    } = req.body;

    if (!shippingName || !shippingPhone || !shippingAddress || !shippingCity || !paymentMethod) {
      throw new AppError('Shipping address and payment method are required', 400);
    }

    const validPaymentMethods = ['COD', 'BANK_TRANSFER', 'MOMO'];
    if (!validPaymentMethods.includes(paymentMethod)) {
      throw new AppError('Invalid payment method', 400);
    }

    const customer = await prisma.customer.findUnique({
      where: { accountId },
      include: {
        cart: {
          include: {
            items: {
              include: {
                variant: {
                  include: {
                    product: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    if (!customer.cart || customer.cart.items.length === 0) {
      throw new AppError('Cart is empty', 400);
    }

    for (const item of customer.cart.items) {
      if (item.variant.stock < item.quantity) {
        throw new AppError(
          `${item.variant.product.name} - ${item.variant.color} ${item.variant.size} does not have enough stock`,
          400
        );
      }
    }

    let subtotal = 0;
    for (const item of customer.cart.items) {
      const price = Number(item.variant.product.salePrice ?? item.variant.product.basePrice);
      subtotal += price * item.quantity;
    }

    let discount = 0;
    let voucherId: string | undefined;

    if (voucherCode) {
      const voucher = await prisma.voucher.findUnique({ where: { code: voucherCode } });

      if (!voucher || !voucher.isActive) {
        throw new AppError('Invalid or inactive voucher', 400);
      }

      if (voucher.expiresAt && voucher.expiresAt < new Date()) {
        throw new AppError('Voucher has expired', 400);
      }

      if (voucher.minOrder && subtotal < Number(voucher.minOrder)) {
        throw new AppError(`Minimum order amount for this voucher is ${voucher.minOrder} VND`, 400);
      }

      if (voucher.maxUses !== null && voucher.usedCount >= voucher.maxUses) {
        throw new AppError('Voucher has reached maximum uses', 400);
      }

      if (voucher.type === 'PERCENTAGE') {
        discount = Math.floor((subtotal * Number(voucher.value)) / 100);
      } else {
        discount = Math.min(Number(voucher.value), subtotal);
      }

      voucherId = voucher.id;
    }

    const shippingFee = 30000;
    const total = subtotal - discount + shippingFee;

    const order = await prisma.order.create({
      data: {
        customerId: customer.id,
        status: 'PENDING',
        subtotal,
        discount,
        shippingFee,
        total,
        voucherId: voucherId || null,
        shippingName,
        shippingPhone,
        shippingAddress,
        shippingCity,
        paymentMethod,
        note: note || null,
        items: {
          create: customer.cart.items.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
            price: Number(item.variant.product.salePrice ?? item.variant.product.basePrice),
            productName: item.variant.product.name,
            variantInfo: `${item.variant.color} - ${item.variant.size}`,
          })),
        },
        statusHistory: {
          create: [
            {
              status: 'PENDING',
              note: 'Order placed by customer',
            },
          ],
        },
        payment: {
          create: {
            method: paymentMethod,
            amount: total,
            status: 'PENDING',
          },
        },
      },
      include: {
        items: true,
        statusHistory: true,
        payment: true,
        voucher: true,
      },
    });

    if (voucherId) {
      await prisma.voucher.update({
        where: { id: voucherId },
        data: { usedCount: { increment: 1 } },
      });
    }

    await Promise.all(
      customer.cart.items.map((item) =>
        prisma.productVariant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } },
        })
      )
    );

    await prisma.cartItem.deleteMany({ where: { cartId: customer.cart.id } });

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { page = '1', limit = '10', status } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const where: Record<string, unknown> = { customerId: customer.id };
    if (status) {
      where.status = status;
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' },
        include: {
          items: {
            include: {
              variant: {
                include: {
                  product: {
                    include: {
                      images: { where: { isPrimary: true }, take: 1 },
                    },
                  },
                },
              },
            },
          },
          payment: true,
          voucher: { select: { code: true, type: true, value: true } },
        },
      }),
      prisma.order.count({ where }),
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

export const getOrder = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { id } = req.params;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const order = await prisma.order.findFirst({
      where: { id, customerId: customer.id },
      include: {
        items: {
          include: {
            variant: {
              include: {
                product: {
                  include: {
                    images: { where: { isPrimary: true }, take: 1 },
                  },
                },
              },
            },
          },
        },
        statusHistory: { orderBy: { createdAt: 'desc' } },
        payment: true,
        voucher: { select: { code: true, type: true, value: true } },
      },
    });

    if (!order) {
      throw new AppError('Order not found', 404);
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelOrder = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { id } = req.params;
    const { reason } = req.body;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const order = await prisma.order.findFirst({
      where: { id, customerId: customer.id },
      include: { items: true, payment: true },
    });

    if (!order) {
      throw new AppError('Order not found', 404);
    }

    if (order.status !== 'PENDING') {
      throw new AppError('Only pending orders can be cancelled', 400);
    }

    await prisma.$transaction(async (tx) => {
      await tx.order.update({
        where: { id },
        data: { status: 'CANCELLED' },
      });

      await tx.orderStatusHistory.create({
        data: {
          orderId: id,
          status: 'CANCELLED',
          note: reason || 'Cancelled by customer',
        },
      });

      if (order.payment) {
        await tx.payment.update({
          where: { orderId: id },
          data: { status: 'REFUNDED' },
        });
      }

      await Promise.all(
        order.items.map((item) =>
          tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { increment: item.quantity } },
          })
        )
      );
    });

    const updatedOrder = await prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
        statusHistory: { orderBy: { createdAt: 'desc' } },
        payment: true,
      },
    });

    res.json({
      success: true,
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};
