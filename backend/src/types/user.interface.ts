import { Document } from "mongoose";
export interface IUSer extends Document{
    name?:string;
    email:string;
    password:string;
    role?: "user" | "seller" | "admin";
    isBlocked:boolean;
}