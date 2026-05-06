import type { Document } from "mongoose";
import type mongoose from "mongoose";

export interface IProduct extends Document{
    name:String;
    description:String;
    price:number;
    seller: mongoose.Types.ObjectId;
    stock:number;
    rating:Number,
    numReviews:Number,
    isApproved:Boolean
}

