import express from "express";
import cors from "cors";
import dotenv from "dotenv";
const app = express();

dotenv.config();

//middle wares
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("hello world")
});


export default app;