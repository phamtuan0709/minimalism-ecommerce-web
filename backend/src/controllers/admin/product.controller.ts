import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';
import { generateSlug } from '../../utils/slug';

export const getProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const {
      page = '1',
      limit = '12',
      category,
      search,
      status,
      sort = 'newest',
    } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const where: Record<string, unknown> = {};

    if (category) {
      const cat = await prisma.category.findUnique({ where: { slug: category } });
      if (cat) where.categoryId = cat.id;
    }

    if (search) {
      where.name = { contains: search };
    }

    if (status) {
      where.status = status;
    }

    let orderBy: Record<string, string> = { createdAt: 'desc' };
    if (sort === 'oldest') orderBy = { createdAt: 'asc' };
    else if (sort === 'name_asc') orderBy = { name: 'asc' };
    else if (sort === 'price_asc') orderBy = { basePrice: 'asc' };
    else if (sort === 'price_desc') orderBy = { basePrice: 'desc' };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limitNum,
        orderBy,
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          category: true,
          variants: {
            select: { id: true, color: true, size: true, sku: true, stock: true },
          },
          _count: { select: { reviews: true, wishlists: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      success: true,
      data: products,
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

export const getProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
        variants: { orderBy: [{ color: 'asc' }, { size: 'asc' }] },
        _count: { select: { reviews: true, wishlists: true } },
      },
    });

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const {
      name,
      description,
      material,
      categoryId,
      basePrice,
      salePrice,
      status = 'ACTIVE',
      isFeatured = false,
      isFlashSale = false,
      images = [],
      variants = [],
    } = req.body;

    if (!name || !categoryId || basePrice === undefined) {
      throw new AppError('Name, category and base price are required', 400);
    }

    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    if (!category) {
      throw new AppError('Category not found', 404);
    }

    let slug = generateSlug(name);
    const existingSlug = await prisma.product.findUnique({ where: { slug } });
    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    for (const variant of variants) {
      if (variant.sku) {
        const existingSku = await prisma.productVariant.findUnique({ where: { sku: variant.sku } });
        if (existingSku) {
          throw new AppError(`SKU ${variant.sku} already exists`, 400);
        }
      }
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description: description || null,
        material: material || null,
        categoryId,
        basePrice: Number(basePrice),
        salePrice: salePrice !== undefined && salePrice !== null ? Number(salePrice) : null,
        status,
        isFeatured: Boolean(isFeatured),
        isFlashSale: Boolean(isFlashSale),
        images: {
          create: images.map(
            (img: { url: string; altText?: string; isPrimary?: boolean; sortOrder?: number }, idx: number) => ({
              url: img.url,
              altText: img.altText || null,
              isPrimary: img.isPrimary !== undefined ? Boolean(img.isPrimary) : idx === 0,
              sortOrder: img.sortOrder !== undefined ? img.sortOrder : idx,
            })
          ),
        },
        variants: {
          create: variants.map((v: { color: string; size: string; sku: string; stock?: number }) => ({
            color: v.color,
            size: v.size,
            sku: v.sku,
            stock: v.stock || 0,
          })),
        },
      },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        variants: true,
        category: true,
      },
    });

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      material,
      categoryId,
      basePrice,
      salePrice,
      status,
      isFeatured,
      isFlashSale,
      images,
      variants,
    } = req.body;

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    let slug = product.slug;
    if (name && name !== product.name) {
      slug = generateSlug(name);
      const existingSlug = await prisma.product.findFirst({
        where: { slug, NOT: { id } },
      });
      if (existingSlug) {
        slug = `${slug}-${Date.now()}`;
      }
    }

    const updateData: Record<string, unknown> = {};
    if (name !== undefined) updateData.name = name;
    if (name !== undefined) updateData.slug = slug;
    if (description !== undefined) updateData.description = description;
    if (material !== undefined) updateData.material = material;
    if (categoryId !== undefined) updateData.categoryId = categoryId;
    if (basePrice !== undefined) updateData.basePrice = Number(basePrice);
    if (salePrice !== undefined) updateData.salePrice = salePrice !== null ? Number(salePrice) : null;
    if (status !== undefined) updateData.status = status;
    if (isFeatured !== undefined) updateData.isFeatured = Boolean(isFeatured);
    if (isFlashSale !== undefined) updateData.isFlashSale = Boolean(isFlashSale);

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: updateData,
    });

    if (images !== undefined) {
      await prisma.productImage.deleteMany({ where: { productId: id } });
      if (images.length > 0) {
        await prisma.productImage.createMany({
          data: images.map(
            (img: { url: string; altText?: string; isPrimary?: boolean; sortOrder?: number }, idx: number) => ({
              productId: id,
              url: img.url,
              altText: img.altText || null,
              isPrimary: img.isPrimary !== undefined ? Boolean(img.isPrimary) : idx === 0,
              sortOrder: img.sortOrder !== undefined ? img.sortOrder : idx,
            })
          ),
        });
      }
    }

    if (variants !== undefined) {
      const existingVariants = await prisma.productVariant.findMany({ where: { productId: id } });
      const incomingIds = variants.filter((v: { id?: string }) => v.id).map((v: { id: string }) => v.id);
      const toDelete = existingVariants.filter((v) => !incomingIds.includes(v.id));

      if (toDelete.length > 0) {
        await prisma.productVariant.deleteMany({
          where: { id: { in: toDelete.map((v) => v.id) } },
        });
      }

      for (const v of variants) {
        if (v.id) {
          await prisma.productVariant.update({
            where: { id: v.id },
            data: {
              color: v.color,
              size: v.size,
              sku: v.sku,
              stock: v.stock !== undefined ? v.stock : undefined,
            },
          });
        } else {
          await prisma.productVariant.create({
            data: {
              productId: id,
              color: v.color,
              size: v.size,
              sku: v.sku,
              stock: v.stock || 0,
            },
          });
        }
      }
    }

    const result = await prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        variants: true,
        category: true,
      },
    });

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    await prisma.product.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const updateInventory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { variants } = req.body;

    if (!variants || !Array.isArray(variants)) {
      throw new AppError('Variants array is required', 400);
    }

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    const updates = await Promise.all(
      variants.map((v: { id: string; stock: number }) =>
        prisma.productVariant.update({
          where: { id: v.id },
          data: { stock: v.stock },
        })
      )
    );

    res.json({
      success: true,
      data: updates,
      message: 'Inventory updated successfully',
    });
  } catch (error) {
    next(error);
  }
};
