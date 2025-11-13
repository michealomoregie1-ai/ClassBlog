import jwt from 'jsonwebtoken'
import User from '../models/user.js';

const authorization = (allowedRoles = [])=>{
    return (req,res,next)=>{
        let token = req.headers.authorization?.split(" ")[1] || null; 

        if (!token) {
            return res.status(401).json({message:"No token provided. Please login"})
        }

        try {
            let decoded = jwt.verify(token,process.env.SECRETKEY);
            req.user = decoded
            User.findById(decoded.id).select('-password');

            if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
                return res.status(403).json({message:"Access denied"})
            }
            next()
        } catch (error) {
            console.log(error);
            res.status(401).json({message:"Invalid or expired token"})
        }
    }
}



export default authorization 