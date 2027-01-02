import { body, validationResult } from 'express-validator';
import prisma from '../lib/prisma.js';

export const validateComment =[
    body("content").trim().notEmpty().withMessage("A comment can't be empty")
]

export async function getComments(req, res){
    const comments = await prisma.comment.findMany({
        where: { postId: Number(req.params.postId) },
        orderBy: { createdAt: "asc" },
        include: { author: { select: { username: true, avatarUrl: true }}}
    });
    res.json(comments);
}

export async function createComment(req, res){
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array().map((err) => err.msg)})
    }

    const postId = Number(req.params.postId);
    const { content } = req.body;
    
    const post = await prisma.post.findUnique({ where: { id: postId }});
    
    if(!post || (!post.published && req.user.role !== "AUTHOR")){
        return res.status(404).json({ message: "Post not found" });
    }

    const comment = await prisma.comment.create({   
        data: { content, postId, authorId: req.user.id},
        include: { author: { select:{ username: true, avatarUrl: true} }}
    });

    return res.status(201).json(comment);
}

export async function updateComment(req, res){
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map((e) => e.msg) });
    }

    const id = Number(req.params.commentId);
    const existing = await prisma.comment.findUnique({
        where: { id },
        include: { post: true }
    });

    if(!existing || (!existing.post.published && req.user.role !== "AUTHOR")){
       return res.status(404).json({ message: "Comment not found"});
    }

    if(existing.authorId !== req.user.id){
       return res.status(403).json({ message: "You can only change your own comments"});
    }

    const comment = await prisma.comment.update({
        where: { id },
        data: { content: req.body.content, editedAt: new Date() },
        include: { author: { select: { username: true, avatarUrl: true } } }
    });

    res.json(comment);
}

export async function deleteComment(req, res){
    const id = Number(req.params.commentId);
    const existing = await prisma.comment.findUnique({ 
        where: { id }, 
        include: { post: true }
    });

    if(!existing || (!existing.post.published && req.user.role !== "AUTHOR")){
        return res.status(404).json({ message: "Comment not found" });
    }

    if(existing.authorId !== req.user.id && req.user.role !== "AUTHOR"){
        return res.status(403).json({ message: "You can only delete your own comments" });
    }

    await prisma.comment.delete({ where: { id } });
    res.status(204).end();
}