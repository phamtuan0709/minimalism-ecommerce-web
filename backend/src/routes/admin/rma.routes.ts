import { Router } from 'express';
import * as rmaController from '../../controllers/admin/rma.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN', 'STAFF'));

router.get('/', rmaController.getRMAs);
router.get('/:id', rmaController.getRMA);
router.put('/:id/status', rmaController.updateRMAStatus);

export default router;
