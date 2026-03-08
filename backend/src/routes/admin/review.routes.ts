import { Router } from 'express';
import * as reviewController from '../../controllers/admin/review.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN', 'STAFF'));

router.get('/', reviewController.getReviews);
router.put('/:id/approve', reviewController.approveReview);
router.put('/:id/reject', reviewController.rejectReview);

export default router;
