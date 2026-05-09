import type { Request, Response } from "express";
import User from "../Models/user.model.js";
import Token from "../Models/token.model.js";
import bcrypt from "bcrypt";
import { generateToken ,refreshToken} from "../utils/generateToken.js";



const registerUser = async (req:Request,res:Response) => {

    const { name,email,password } = req.body;
   
    const existingUser = await User.findOne({email})

    if(existingUser){
        return res.status(400).json({message:"User already exists"})
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const user = await User.create({
        name,
        email,
        password:hashedPassword
    })

    if(!user){
        return res.status(500).json({message:"User not created server error"})
    }

    res.status(201).json({message:"User created successfully"})


}




 const loginUser = async (req:Request,res:Response) => {

    try {
         const {email,password} = req.body

        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({message:"User not found"})
        }

        const isMatched = await bcrypt.compare(password,user.password)

        if(!isMatched){
            return res.status(400).json({message:"Invalid credentials"})
        }

        const token = generateToken(user._id.toString())

        const refreshTokenGnerated = refreshToken(user._id.toString())

        Token.create({
            userId:user._id,
            token:refreshTokenGnerated,
            expiresIn:Date.now() + 7 * 24 * 60 * 60 * 1000
        })

        res.cookie("refreshToken",refreshTokenGnerated,{
            httpOnly:true,
            secure:true,
            sameSite:"strict",
            maxAge:7 * 24 * 60 * 60 * 1000
        })
        
        res.status(200).json({message:"User logged in successfully",token})

    } catch (error) {
        res.status(500).json({message:"Internal server error"})
    }
   
 }


export  {
    registerUser,
    loginUser
}