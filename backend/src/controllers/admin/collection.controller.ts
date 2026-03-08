import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';
import { generateSlug } from '../../utils/slug';

export const getCollections = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { page = '1', limit = '10' } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const [collections, total] = await Promise.all([
      prisma.collection.findMany({
        skip,
        take: limitNum,
        orderBy: { sortOrder: 'asc' },
        include: {
          _count: { select: { products: true } },
          products: {
            take: 4,
            include: {
              product: {
                include: {
                  images: { where: { isPrimary: true }, take: 1 },
                },
              },
            },
            orderBy: { sortOrder: 'asc' },
          },
        },
      }),
      prisma.collection.count(),
    ]);

    res.json({
      success: true,
      data: collections,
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

export const createCollection = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, imageUrl, description, isActive = true, sortOrder = 0 } = req.body;

    if (!name) {
      throw new AppError('Collection name is required', 400);
    }

    let slug = generateSlug(name);
    const existingSlug = await prisma.collection.findUnique({ where: { slug } });
    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    const collection = await prisma.collection.create({
      data: {
        name,
        slug,
        imageUrl: imageUrl || null,
        description: description || null,
        isActive: Boolean(isActive),
        sortOrder: parseInt(sortOrder),
      },
    });

    res.status(201).json({
      success: true,
      data: collection,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCollection = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, imageUrl, description, isActive, sortOrder } = req.body;

    const collection = await prisma.collection.findUnique({ where: { id } });
    if (!collection) {
      throw new AppError('Collection not found', 404);
    }

    let slug = collection.slug;
    if (name && name !== collection.name) {
      slug = generateSlug(name);
      const existingSlug = await prisma.collection.findFirst({
        where: { slug, NOT: { id } },
      });
      if (existingSlug) {
        slug = `${slug}-${Date.now()}`;
      }
    }

    const updateData: Record<string, unknown> = {};
    if (name !== undefined) { updateData.name = name; updateData.slug = slug; }
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (description !== undefined) updateData.description = description;
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);
    if (sortOrder !== undefined) updateData.sortOrder = parseInt(sortOrder);

    const updated = await prisma.collection.update({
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

export const deleteCollection = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const collection = await prisma.collection.findUnique({ where: { id } });
    if (!collection) {
      throw new AppError('Collection not found', 404);
    }

    await prisma.collection.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Collection deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const addProductToCollection = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { productId, sortOrder = 0 } = req.body;

    if (!productId) {
      throw new AppError('Product ID is required', 400);
    }

    const collection = await prisma.collection.findUnique({ where: { id } });
    if (!collection) {
      throw new AppError('Collection not found', 404);
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    const existing = await prisma.collectionProduct.findUnique({
      where: {
        collectionId_productId: {
          collectionId: id,
          productId,
        },
      },
    });

    if (existing) {
      throw new AppError('Product already in collection', 400);
    }

    const collectionProduct = await prisma.collectionProduct.create({
      data: {
        collectionId: id,
        productId,
        sortOrder: parseInt(sortOrder),
      },
      include: {
        product: {
          include: {
            images: { where: { isPrimary: true }, take: 1 },
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      data: collectionProduct,
    });
  } catch (error) {
    next(error);
  }
};

export const removeProductFromCollection = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id, productId } = req.params;

    const existing = await prisma.collectionProduct.findUnique({
      where: {
        collectionId_productId: {
          collectionId: id,
          productId,
        },
      },
    });

    if (!existing) {
      throw new AppError('Product not in collection', 404);
    }

    await prisma.collectionProduct.delete({
      where: {
        collectionId_productId: {
          collectionId: id,
          productId,
        },
      },
    });

    res.json({
      success: true,
      message: 'Product removed from collection',
    });
  } catch (error) {
    next(error);
  }
};
