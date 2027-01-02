import "dotenv/config";
import express from "express";
import cors  from 'cors';
import postRouter from './routes/postRouter.js';
import authRouter from './routes/authRouter.js';
import userRouter from './routes/userRouter.js';

const app = express();

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174'] }));
app.use(express.json());
app.use('/posts', postRouter);
app.use('/auth', authRouter);
app.use('/users', userRouter);

app.get("/",(req,res) => {
    res.json({message: "API is running"});
});

const PORT = process.env.PORT || 3000;

app.listen( PORT, () =>{
    console.log(`Server is running on port: http://localhost:${PORT}`);
});
