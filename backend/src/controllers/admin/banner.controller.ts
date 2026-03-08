import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/error.middleware';

export const getBanners = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const banners = await prisma.banner.findMany({
      orderBy: { position: 'asc' },
    });

    res.json({
      success: true,
      data: banners,
    });
  } catch (error) {
    next(error);
  }
};

export const createBanner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { title, imageUrl, linkUrl, position = 0, isActive = true } = req.body;

    if (!title || !imageUrl) {
      throw new AppError('Title and image URL are required', 400);
    }

    const banner = await prisma.banner.create({
      data: {
        title,
        imageUrl,
        linkUrl: linkUrl || null,
        position: parseInt(position),
        isActive: Boolean(isActive),
      },
    });

    res.status(201).json({
      success: true,
      data: banner,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBanner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, imageUrl, linkUrl, position, isActive } = req.body;

    const banner = await prisma.banner.findUnique({ where: { id } });
    if (!banner) {
      throw new AppError('Banner not found', 404);
    }

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (linkUrl !== undefined) updateData.linkUrl = linkUrl;
    if (position !== undefined) updateData.position = parseInt(position);
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);

    const updated = await prisma.banner.update({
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

export const deleteBanner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const banner = await prisma.banner.findUnique({ where: { id } });
    if (!banner) {
      throw new AppError('Banner not found', 404);
    }

    await prisma.banner.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Banner deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
