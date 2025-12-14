import { Router } from 'express';
import { sweetsController } from '../controllers/sweetsController';
import { authenticate, isAdmin } from '../middleware/authMiddleware';

const router = Router();

router.get('/', authenticate, sweetsController.getAll);
router.get('/search', authenticate, sweetsController.search);
router.get('/:id', authenticate, sweetsController.getById);
router.post('/', authenticate, sweetsController.create);
router.put('/:id', authenticate, sweetsController.update);
router.delete('/:id', authenticate, isAdmin, sweetsController.delete);
router.post('/:id/purchase', authenticate, sweetsController.purchase);
router.post('/:id/restock', authenticate, isAdmin, sweetsController.restock);

export default router;
