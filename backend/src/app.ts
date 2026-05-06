import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import UserRouter from "./routes/user.routes.js"
import CategoryRouter from "./routes/category.routes.js"
const app = express();

dotenv.config();
connectDB();
//middle wares
app.use(cors());
app.use(express.json());

app.get("/api",(req,res)=>{
    res.send("hello world")
});

//Routes
app.use("/api/",UserRouter)
app.use("/api/categories",CategoryRouter)


export default app;