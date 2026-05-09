import jwt from "jsonwebtoken"
import type { Request, Response, NextFunction } from "express"

interface JwtPayload {
  userId: string
}

interface AuthenticatedRequest extends Request {
  user?: {
    userId: string
  }
}

export  const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {

// const authHeader  = req.headers.authorization

// if(!authHeader?.startsWith("Bearer")){
//     return res.status(401).json({message:"Unauthorized"})
// }

// const token = authHeader?.split(' ')[1]

const token = req.cookies.refreshToken
console.log(req.cookies.refreshToken);


jwt.verify(token!,process.env.JWT_SECRET!,(err: jwt.VerifyErrors | null, decoded: jwt.JwtPayload | string | undefined)=>{
    if(err){
        return res.status(401).json({message:"Unauthorized"})
    }
    if (decoded && typeof decoded === 'object' && 'userId' in decoded) {
        req.user = decoded as { userId: string }
    }
    next()
})


}