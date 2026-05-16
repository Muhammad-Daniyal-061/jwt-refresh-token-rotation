import type { Request, Response } from "express";
import User from "../Models/user.model.js";
import Token from "../Models/token.model.js";
import bcrypt from "bcrypt";
import { generateToken, refreshToken } from "../utils/generateToken.js";
import jwt from "jsonwebtoken";



const registerUser = async (req: Request, res: Response) => {

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email })

    if (existingUser) {
        return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    })

    if (!user) {
        return res.status(500).json({ message: "User not created server error" })
    }

    res.status(201).json({ message: "User created successfully" })


}




const loginUser = async (req: Request, res: Response) => {

    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }

        const isMatched = await bcrypt.compare(password, user.password)

        if (!isMatched) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        const token = generateToken(user._id.toString())

        const refreshTokenGenerated = refreshToken(user._id.toString())

        // const hashedRefreshToken = await bcrypt.hash(refreshTokenGnerated,10)

        Token.create({
            userId: user._id,
            token: refreshTokenGenerated,
            expiresIn: Date.now() + 7 * 24 * 60 * 60 * 1000
        })

        res.cookie("refreshToken", refreshTokenGenerated, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({ message: "User logged in successfully", token })

    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }

}


const refreshTokenController = async (req: Request, res: Response) => {

    try {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            return res.status(401).json({ message: "Unauthorized" })
        }


        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!)

        const tokenDoc = await Token.findOne({
            token: refreshToken
        })

        if (!tokenDoc) {
            return res.status(401).json({ message: "Invalid refresh token" })
        }

        await Token.deleteOne({
            _id: tokenDoc._id
        })

        const newAccessToken = generateToken(decoded.toString())
        const newRefreshToken = refreshToken(decoded.toString())

        Token.create({
            userId: decoded.toString(),
            token: newRefreshToken,
            expiresIn: Date.now() + 7 * 24 * 60 * 60 * 1000
        })

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({ message: "Token refreshed successfully", token: newAccessToken })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }

}


const LogoutCntroller = async (req:Request,res:Response)=>{

    try {
        const token = req.cookies.refreshToken || req.cookies.newRefreshToken ;
        await Token.deleteOne({
            token:token
        })

        res.clearCookie("refreshToken")

        res.status(200).json({
            message: 'Logged out successfully'
        });
        
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}

export {
    registerUser,
    loginUser,
    refreshTokenController,
    LogoutCntroller
}