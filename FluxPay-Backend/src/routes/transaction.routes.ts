import { Router } from 'express';
import { createTransfer, getHistory } from '../controllers/transaction.controller.js';
import { authGuard } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/transfer', authGuard, createTransfer);
router.get('/history', authGuard, getHistory);

export default router;
