import cloudinary from "../lib/cloudinary.js";
import prisma from '../lib/prisma.js';

const userFields = { id: true, username: true, role: true, avatarUrl: true };

async function deleteFromCloudinary(avatarId){
    try{
        await cloudinary.uploader.destroy(avatarId)
    } catch {
        console.error(`Couldn't delete ${avatarId} from Cloudinary`);
    }
}

export async function saveAvatar(req, res){
    if(!req.file){
        return res.status(400).json({ message: "Pick an image file."});
    }

    const file = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    let uploaded
    try{
        uploaded = await cloudinary.uploader.upload(file, {
            transformation: [{ width: 256, height: 256, crop: "fill", gravity: "face"}]
        });
    } catch {
        return res.status(502).json({ message: "Your photo couldn't be uploaded. Try again."})
    }

    const old = await prisma.user.findUnique({ where: { id: req.user.id }});
    const user = await prisma.user.update({
        where: { id: req.user.id},
        data: { avatarUrl: uploaded.secure_url, avatarId: uploaded.public_id },
        select: userFields,
    });

    if(old.avatarId){
        await deleteFromCloudinary(old.avatarId);
    }

    res.json(user);
}

export async function removeAvatar(req, res) {
    const old = await prisma.user.findUnique({ where: { id: req.user.id }});
    const user = await prisma.user.update({
        where: { id: req.user.id },
        data: { avatarUrl: null, avatarId: null },
        select: userFields
    })

    if(old.avatarId){
        await deleteFromCloudinary(old.avatarId);
    }
    
    res.json(user);
}