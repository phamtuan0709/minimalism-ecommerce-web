import { Router } from 'express';
import * as staffController from '../../controllers/admin/staff.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN'));

router.get('/', staffController.getStaff);
router.get('/:id', staffController.getStaffMember);
router.post('/', staffController.createStaff);
router.put('/:id', staffController.updateStaff);
router.delete('/:id', staffController.deleteStaff);
router.patch('/:id/toggle-active', staffController.toggleActive);

export default router;
