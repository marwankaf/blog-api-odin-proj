import { Router } from "express";
import * as commentController from "../controllers/commentController.js"
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router({ mergeParams: true });

router.get('/', commentController.getComments);
router.post('/', requireAuth, commentController.validateComment, commentController.createComment);
router.put('/:commentId',requireAuth, commentController.validateComment, commentController.updateComment);
router.delete('/:commentId', requireAuth, commentController.deleteComment);

export default router;