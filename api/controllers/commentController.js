import prisma from '../lib/prisma.js';

export async function getComments(req, res){
    const comments = await prisma.comment.findMany({
        where: { postId: Number(req.params.postId) },
        orderBy: { createdAt: "asc" },
        include: { author: { select: { username: true }}}
    });
    res.json(comments);
}

export async function createComment(req, res){
    const postId = Number(req.params.postId);
    const { content, authorId } = req.body;

    if( !content || !authorId ){
        return res.status(400).json({ message: "Content and authorId are required" });
    }
    
    const post = await prisma.post.findUnique({ where: { id: postId }});
    
    if(!post){
        return res.status(404).json({ message: "Post not found" });
    }

    const comment = await prisma.comment.create({
        data: { content, postId, authorId: Number(authorId)}
    });

    return res.status(201).json(comment);
}

export async function updateComment(req, res){
    const id = Number(req.params.commentId);
    const existing = await prisma.comment.findUnique({ where: { id }});

    if(!existing){
       return res.status(404).json({ message: "Comment not found"});
    }

    const comment = await prisma.comment.update({
        where: { id },
        data: { content: req.body.content }
    });

    res.json(comment);
}

export async function deleteComment(req, res){
    const id = Number(req.params.commentId);
    const existing = await prisma.comment.findUnique({ where: { id }});

    if(!existing){
        return res.status(404).json({ message: "Comment not found" });
    }

    await prisma.comment.delete({ where: { id } });
    res.status(204).end();
}