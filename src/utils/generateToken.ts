import jwt from "jsonwebtoken"


const generateToken = (userId: string)=>{
    return jwt.sign({userId},process.env.JWT_SECRET!,{expiresIn:"1hr"})
}


const refreshToken = (userId :string) =>{
    return jwt.sign({userId},process.env.REFRESH_TOKEN_SECRET!,{expiresIn:"7d"})
}




export {
    generateToken,
    refreshToken
}