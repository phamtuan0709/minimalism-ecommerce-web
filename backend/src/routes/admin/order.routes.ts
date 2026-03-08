import { Router } from 'express';
import * as orderController from '../../controllers/admin/order.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN', 'STAFF'));

router.get('/', orderController.getOrders);
router.get('/incoming', orderController.getIncomingOrders);
router.get('/:id', orderController.getOrder);
router.put('/:id/status', orderController.updateOrderStatus);
router.post('/payments/:id/verify', orderController.verifyPayment);
router.post('/payments/:id/reject', orderController.rejectPayment);

export default router;
