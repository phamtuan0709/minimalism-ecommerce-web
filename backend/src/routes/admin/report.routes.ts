import { Router } from 'express';
import * as reportController from '../../controllers/admin/report.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN', 'STAFF'));

router.get('/revenue', reportController.getRevenueDashboard);
router.get('/wishlist', reportController.getWishlistAnalytics);

export default router;
