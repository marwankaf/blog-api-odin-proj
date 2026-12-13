import prisma from '../lib/prisma.js'

export async function getPosts(req,res){
    const posts = await prisma.post.findMany({
        orderBy: { createdAt: 'desc' },
        include: { author: { select: { username: true } }},
    });
    res.json(posts);
}

export async function getPost(req,res){
    const post = await prisma.post.findUnique({
        where: { id: Number(req.params.id)},
        include: { author: { select: {username: true } }},
    });

    if(!post){
        return res.status(404).json({ message: "Post not found." });
    }

    res.json(post)
}

export async function createPost(req, res){
    const { title, content, authorId } =  req.body;
    if( !title || !content || !authorId ){
        return res.status(400).json({ message: "Title, content and authorId are required" });
    }
    const post = await prisma.post.create({
        data: { title, content, authorId: Number(authorId)}
    });

    res.status(201).json(post);
}

export async function updatePost(req, res){
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({
        where: { id }
    });

    if(!existing){
        return res.status(404).json({ message: "Post not found" });
    }

    const { title, content, published } = req.body 
    const post = await prisma.post.update({
        where: { id },
        data: { title, content, published },
    });

    res.json(post);
}

export async function deletePost(req, res){
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({
        where: { id },
    });

    if(!existing){
        return res.status(404).json({ message: "Post not found"})
    }

    await prisma.post.delete({ where: { id }});
    res.status(204).end()
}