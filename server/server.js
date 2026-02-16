import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import {serve} from "inngest/express";
import {inngest,functions} from"./inngest/index.js"
const app=express();
app.use(express.json());
app.use(cors());
app.get('/',(req,res)=>res.send('server is live!'));
app.use("/api/inngest",server({client:inngest,functions}));
const PORT=process.env.PORT||5000
app.listen(PORT,()=>console.log(`Server is Running on PORT ${PORT}`))