import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import { type Request, type Response, type NextFunction} from 'express';

export interface AuthRequest extends Request {
    user ?: any;
}

interface DecodedToken {
    id: string;
    iat: number;
    exp: number;
}

export const authMiddleware = async (
        req: AuthRequest,
        res: Response,
        next: NextFunction
    ) => {

    let token : string | undefined;

    if(req.headers.authorization?.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if(!token) {
        return res.status(401).json({ 
            message: 'Not authorized, no token' 
        });
    }
    
    try {
        const secret = process.env.JWT_USER_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET is not defined in environment variables');
        }

        const decoded = jwt.verify(token, secret) as DecodedToken;

        const user = await User.findById(decoded.id).select('-password');
        if (!user) {
            return res.status(401).json({
            message: 'User not found',
            });
        }
        req.user = user;

        next();

    } catch (error: any){
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ 
                message: 'Token expired' 
            });
        }

        console.error('Auth Middleware Error:', error.message);
        res.status(401).json({ 
            message: 'Invalid token' 
        });
    }
}