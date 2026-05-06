import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js";
import type { IUSer } from "../types/user.interface.js";
import { hashedPassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";

export const registerService = async (data: IUSer) => {
  console.log(data);

  if (!data.name || !data.role || !data.password || !data.email) {
    throw new Error("Enter Valid Feild");
  }
  console.log("dfdfd");
  
  const { name, email, password, role } = data;

  //check if user exist;
  const existingUser = await userModel.findOne({ email });

  if (existingUser) {
    throw new Error("User already Exists");
  }

  const hashedPass = await hashedPassword(password);

  const user = await userModel.create({
    name: name,
    password: hashedPass,
    email: email,
    role: role,
    isBlocked: false,
  });

  // generate token
  const token = await generateToken({ id: user._id, role: user.role });

  return {
    user,
    token,
  };
};


export const loginService = async(data:IUSer)=>{
    const {email, password} = data;

    if(!email || !password){
        throw new Error("Enter All feilds");
    }

    //check if user exist

    const user = await userModel.findOne({email});
    if(!user){
        throw new Error("User not Exist");
    }

    //check password;

    const checkPassword = await bcrypt.compare(password, user.password);

    if(!checkPassword){
        throw new Error("Email id or password is wrong!!!");
    }

    const token = await generateToken({ id: user._id, role: user.role });

    return {
        user,
        token
    }

}
