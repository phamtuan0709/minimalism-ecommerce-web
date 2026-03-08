import { Router } from 'express';
import * as collectionController from '../../controllers/admin/collection.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN'));

router.get('/', collectionController.getCollections);
router.post('/', collectionController.createCollection);
router.put('/:id', collectionController.updateCollection);
router.delete('/:id', collectionController.deleteCollection);
router.post('/:id/products', collectionController.addProductToCollection);
router.delete('/:id/products/:productId', collectionController.removeProductFromCollection);

export default router;
