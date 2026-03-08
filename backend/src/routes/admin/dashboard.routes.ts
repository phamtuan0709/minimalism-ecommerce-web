import { Router } from 'express';
import * as dashboardController from '../../controllers/admin/dashboard.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN', 'STAFF'));

router.get('/', dashboardController.getDashboard);

export default router;
