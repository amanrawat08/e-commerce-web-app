import jwt from "jsonwebtoken";

export const generateToken = async(payload:Object)=>{
    return await jwt.sign(payload, process.env.JWT_SECRET_KEY as string, {
        expiresIn:"7d"
    } )
}