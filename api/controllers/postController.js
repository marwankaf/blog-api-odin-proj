import prisma from '../lib/prisma.js'

export async function getPosts(req,res){
    let where = { published: true};
    if(req.user?.role === "AUTHOR"){
        where = {};
    } else if(req.user){
        where = { OR: [ { published: true }, { authorId: req.user.id } ]};
    }

    const posts = await prisma.post.findMany({
        where,
        orderBy: { createdAt: "desc"},
        include: { author: { select: {username: true, avatarUrl: true}}}
    });
    res.json(posts)
}

export async function getPost(req,res){
    const post = await prisma.post.findUnique({
        where: { id: Number(req.params.id)},
        include: { author: { select: {username: true, avatarUrl: true } }},
    });
    
    if(!post){
       return res.status(404).json({ message: "Post not found."});
    }

    const isAuthor = req.user?.role === "AUTHOR";
    const isOwner = req.user?.id === post.authorId;
    if(!post.published && !isAuthor && !isOwner){
       return res.status(404).json({ message: "Post not found."});
    }

    res.json(post)
}

export async function createPost(req, res){
    const { title, content } =  req.body;
    if( !title || !content ){
        return res.status(400).json({ message: "Title and content are required" });
    }
    const post = await prisma.post.create({
        data: { title, content, authorId: req.user.id}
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
    
    const { title, content, published } = req.body;
    const isOwner = existing.authorId === req.user.id;
    const isAuthor = req.user.role === "AUTHOR";
    const onlyUnpublish = published === false && title === undefined && content === undefined;
    
    if(!isOwner && !isAuthor){
        return res.status(403).json({ message: "You can only change your own posts"})
    }
    if(!isOwner && !onlyUnpublish){
        return res.status(403).json({ message: "You can only unpublish or delete other users' posts"})
    }
    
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
        return res.status(404).json({ message: "Post not found" });
    }

    if(existing.authorId !== req.user.id && req.user.role !== "AUTHOR"){
        return res.status(403).json({ message: "You can only delete your own posts"});  
    }

    await prisma.post.delete({ where: { id }});
    res.status(204).end()
}