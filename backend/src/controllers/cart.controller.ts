import { Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { AppError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

const getOrCreateCart = async (customerId: string) => {
  let cart = await prisma.cart.findUnique({
    where: { customerId },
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
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { customerId },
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
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  }

  return cart;
};

export const getCart = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const cart = await getOrCreateCart(customer.id);

    res.json({
      success: true,
      data: cart,
    });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { variantId, quantity = 1 } = req.body;

    if (!variantId) {
      throw new AppError('Variant ID is required', 400);
    }

    if (quantity < 1) {
      throw new AppError('Quantity must be at least 1', 400);
    }

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
      include: { product: true },
    });

    if (!variant) {
      throw new AppError('Product variant not found', 404);
    }

    if (variant.product.status !== 'ACTIVE') {
      throw new AppError('Product is not available', 400);
    }

    if (variant.stock < quantity) {
      throw new AppError('Insufficient stock', 400);
    }

    let cart = await prisma.cart.findUnique({ where: { customerId: customer.id } });
    if (!cart) {
      cart = await prisma.cart.create({ data: { customerId: customer.id } });
    }

    const existingItem = await prisma.cartItem.findFirst({
      where: { cartId: cart.id, variantId },
    });

    if (existingItem) {
      const newQty = existingItem.quantity + quantity;
      if (newQty > variant.stock) {
        throw new AppError('Insufficient stock', 400);
      }
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQty },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          variantId,
          quantity,
        },
      });
    }

    await prisma.cart.update({ where: { id: cart.id }, data: { updatedAt: new Date() } });

    const updatedCart = await getOrCreateCart(customer.id);

    res.json({
      success: true,
      data: updatedCart,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { id } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      throw new AppError('Quantity must be at least 1', 400);
    }

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const cart = await prisma.cart.findUnique({ where: { customerId: customer.id } });
    if (!cart) {
      throw new AppError('Cart not found', 404);
    }

    const cartItem = await prisma.cartItem.findFirst({
      where: { id, cartId: cart.id },
      include: { variant: true },
    });

    if (!cartItem) {
      throw new AppError('Cart item not found', 404);
    }

    if (quantity > cartItem.variant.stock) {
      throw new AppError('Insufficient stock', 400);
    }

    await prisma.cartItem.update({
      where: { id },
      data: { quantity },
    });

    await prisma.cart.update({ where: { id: cart.id }, data: { updatedAt: new Date() } });

    const updatedCart = await getOrCreateCart(customer.id);

    res.json({
      success: true,
      data: updatedCart,
    });
  } catch (error) {
    next(error);
  }
};

export const removeCartItem = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;
    const { id } = req.params;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const cart = await prisma.cart.findUnique({ where: { customerId: customer.id } });
    if (!cart) {
      throw new AppError('Cart not found', 404);
    }

    const cartItem = await prisma.cartItem.findFirst({
      where: { id, cartId: cart.id },
    });

    if (!cartItem) {
      throw new AppError('Cart item not found', 404);
    }

    await prisma.cartItem.delete({ where: { id } });
    await prisma.cart.update({ where: { id: cart.id }, data: { updatedAt: new Date() } });

    const updatedCart = await getOrCreateCart(customer.id);

    res.json({
      success: true,
      data: updatedCart,
    });
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId = req.user?.accountId;

    const customer = await prisma.customer.findUnique({ where: { accountId } });
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    const cart = await prisma.cart.findUnique({ where: { customerId: customer.id } });
    if (!cart) {
      res.json({ success: true, message: 'Cart is already empty' });
      return;
    }

    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    await prisma.cart.update({ where: { id: cart.id }, data: { updatedAt: new Date() } });

    res.json({
      success: true,
      message: 'Cart cleared successfully',
    });
  } catch (error) {
    next(error);
  }
};
