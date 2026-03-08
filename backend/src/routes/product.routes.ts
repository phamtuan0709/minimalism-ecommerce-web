import { Router } from 'express';
import * as productController from '../controllers/product.controller';

const router = Router();

router.get('/featured', productController.getFeaturedProducts);
router.get('/flash-sale', productController.getFlashSaleProducts);
router.get('/categories', productController.getCategories);
router.get('/', productController.getProducts);
router.get('/:slug', productController.getProduct);

export default router;
