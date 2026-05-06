import mongoose from "mongoose";
import { log } from "node:console";

export const connectDB  = async()=>{
    
    try {
        await mongoose.connect(process.env.MONGO_URL as string);
        console.log("MongoDb Connected");
        
    } catch (error) {
        console.log(error);
        process.exit(-1);
        console.log("Something went wrong in DB");
        
    }


}