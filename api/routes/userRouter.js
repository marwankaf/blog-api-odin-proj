import { Router } from 'express';
import * as userController from '../controllers/userController.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { readAvatar } from '../middleware/readAvatar.js';

const router = Router();

router.put('/me/avatar', requireAuth, readAvatar, userController.saveAvatar);
router.delete('/me/avatar', requireAuth, userController.removeAvatar);

export default router;