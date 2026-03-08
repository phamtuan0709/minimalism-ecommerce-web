import { Router } from 'express';
import * as voucherController from '../../controllers/admin/voucher.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN'));

router.get('/', voucherController.getVouchers);
router.post('/', voucherController.createVoucher);
router.put('/:id', voucherController.updateVoucher);
router.delete('/:id', voucherController.deleteVoucher);
router.patch('/:id/toggle-active', voucherController.toggleActive);

export default router;
