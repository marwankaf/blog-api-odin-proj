import { Router } from 'express';
import * as postController from '../controllers/postController.js';
import { requireAuth, optionalAuth, requireAuthor } from '../middleware/requireAuth.js';
import commentRouter from './commentRouter.js';

const router = Router();
router.use('/:postId/comments', commentRouter);

router.get('/', optionalAuth, postController.getPosts);
router.get('/:id', optionalAuth, postController.getPost);
router.post('/', requireAuth, requireAuthor, postController.createPost);
router.put('/:id', requireAuth, requireAuthor, postController.updatePost);
router.delete('/:id', requireAuth, requireAuthor, postController.deletePost);

export default router;
