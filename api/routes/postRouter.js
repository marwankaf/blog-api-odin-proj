import { Router } from 'express';
import * as postController from '../controllers/postController.js';
import commentRouter from './commentRouter.js';

const router = Router();
router.use('/:postId/comments', commentRouter);

router.get('/', postController.getPosts);
router.get('/:id', postController.getPost);
router.post('/', postController.createPost);
router.put('/:id', postController.updatePost);
router.delete('/:id', postController.deletePost);

export default router;
