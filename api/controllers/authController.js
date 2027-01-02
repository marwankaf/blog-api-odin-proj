import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import prisma from '../lib/prisma.js';

export const validateSignup = [
    body("username")
        .trim()
        .isLength({ min: 3, max: 30})
        .withMessage("Username must be between 3 and 30 charcters")
        .bail()
        .custom(async (username) => {
        const existing = await prisma.user.findUnique({ where: { username } });
        if (existing) {
            throw new Error("Username is already taken");
        }
    }),
    
    body("password").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/).withMessage("Password must be at least 8 characters, with an uppercase letter, a lowercase letter and a number"),
];

export async function signup(req, res){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array().map(e => e.msg) });
    }
    const { username, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {username, passwordHash},
        omit: { passwordHash: true}
    });

    res.status(201).json(user);
}

export const validateLogin = [
    body("username").trim().notEmpty().withMessage("Username is required"),
    body("password").notEmpty().withMessage("Password is required")
];

export async function login(req, res){
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array().map(e => e.msg)})
    }

    const { username, password } =  req.body;

    const user = await prisma.user.findUnique({ where: { username } });
    if(!user){
        return res.status(401).json({ message: "Username or password incorrect" });
    }

    const match = await bcrypt.compare( password, user.passwordHash)
    if(!match){
        return res.status(401).json({ message: "Username or password incorrect" });
    }

    const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
    
    res.json({ token });
}

export async function me(req, res){
    const user = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: { id: true, username: true, role: true, avatarUrl: true }
    })

    if(!user){
        return res.status(401).json({ message: "Your log in is invalid or expired"});
    }

    res.json(user);
}