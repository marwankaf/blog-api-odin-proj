import * as authController from '../controllers/authController.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { Router } from 'express';

const router = Router();

router.post('/signup', authController.validateSignup, authController.signup);
router.post('/login', authController.validateLogin, authController.login);
router.get('/me', requireAuth, authController.me); 

export default router;