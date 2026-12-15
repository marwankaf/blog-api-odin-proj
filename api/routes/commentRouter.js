import { Router } from "express";
import * as commentController from "../controllers/commentController.js"
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router({ mergeParams: true });

router.get('/', commentController.getComments);
router.post('/', requireAuth, commentController.createComment);
router.put('/:commentId',requireAuth, commentController.updateComment);
router.delete('/:commentId', requireAuth, commentController.deleteComment);

export default router;