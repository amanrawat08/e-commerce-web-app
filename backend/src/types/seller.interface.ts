import type { Document } from "mongoose";


export interface ISeller extends Document{
    name:string;
    shopName:string,
    isApproved:boolean, 
}