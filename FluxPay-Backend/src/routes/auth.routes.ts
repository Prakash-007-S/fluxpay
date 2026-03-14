import { Router } from 'express';
import { signup, loginStep1, verifyOTP } from '../controllers/auth.controller.js';

const router = Router();

router.post('/signup', signup);
router.post('/login/step1', loginStep1);
router.post('/login/verify', verifyOTP);

export default router;
