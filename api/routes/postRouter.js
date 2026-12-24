import { Router } from 'express';
import * as postController from '../controllers/postController.js';
import { requireAuth, optionalAuth } from '../middleware/requireAuth.js';
import commentRouter from './commentRouter.js';

const router = Router();
router.use('/:postId/comments', commentRouter);

router.get('/', optionalAuth, postController.getPosts);
router.get('/:id', optionalAuth, postController.getPost);
router.post('/', requireAuth, postController.createPost);
router.put('/:id', requireAuth, postController.updatePost);
router.delete('/:id', requireAuth, postController.deletePost);

export default router;
