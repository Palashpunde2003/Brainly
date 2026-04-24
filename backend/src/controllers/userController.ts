import express from 'express';
import type {Request, Response} from 'express';

import User from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import z from 'zod';
import { Types } from 'mongoose';
import { authMiddleware } from '../middleware/authMiddleware.js';

const generateToken = (id: string | Types.ObjectId) => {
    return jwt.sign({id: id.toString()}, process.env.JWT_USER_SECRET as string, {
        expiresIn: '30d'
    });
}

const registerSchema = z.object({
    username: z.string()
                .min(3, "username must be more than 3 letter")
                .max(13, "username must be less than 10 letter"),
    password: z.string()
                .min(8, "password must be atleast 8 digits")
                .max(20, "password must be less than 8 digits")
                .refine((password) => /[A-Z]/.test(password), {
                    message: 'Password must contain at least one uppercase letter',
                })
                .refine((password) => /[a-z]/.test(password), {
                    message: 'Password must contain at least one lowercase letter',
                })
                .refine((password) => /[0-9]/.test(password), {
                     message: 'Password must contain at least one number',
                })
                .refine((password) => /[^A-Za-z0-9]/.test(password), {
                    message: 'Password must contain at least one special character',
                })
});

const loginSchema = z.object({
    username: z.string()
                .min(3, "username must be more than 3 letter")
                .max(13, "username must be less than 10 letter"),
    password: z.string()
                .min(8, "password must be atleast 8 digits")
                .max(20, "password must be less than 8 digits")
                .refine((password) => /[A-Z]/.test(password), {
                    message: 'Password must contain at least one uppercase letter',
                })
                .refine((password) => /[a-z]/.test(password), {
                    message: 'Password must contain at least one lowercase letter',
                })
                .refine((password) => /[0-9]/.test(password), {
                     message: 'Password must contain at least one number',
                })
                .refine((password) => /[^A-Za-z0-9]/.test(password), {
                    message: 'Password must contain at least one special character',
                })
});

export const registerUser = async(req: Request, res: Response) => {
    try {
        const validation = registerSchema.safeParse(req.body);

        if(!validation.success) {
            return res.status(400).json({
                errors: z.flattenError(validation.error)
            });
        }

        const {username, password} = validation.data;

        const userExist = await User.findOne({ username });

        if (userExist) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            username,
            password: hashedPassword,
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.username,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({
                message: 'Invalid user data'
            });
        }

    } catch (error: any){
        res.status(500).json({
            message: error.message
        });
    }
}

export const loginUser = async(req: Request, res: Response) => {
    try {
        const validation = loginSchema.safeParse(req.body);

        if(!validation.success){
            return res.status(400).json({
                errors: z.flattenError(validation.error)
            });
        }

        const { username, password} = validation.data;

        const user = await User.findOne({ username });
        if(user && (await bcrypt.compare(password, user.password))){
            res.json({
                    _id: user._id,
                    username: user.username,
                    token: generateToken(user._id),
                });
        } else {
            res.status(401).json({
                    message: 'Invalid username or password'
            });
        }

    } catch (error : any) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const logoutUser = async(req: Request, res: Response) => {
    try {

    } catch (error : any) {
        res.status(500).json({
            message: error.message
        });
    }
}

// export const userProfile = async(req: Request, authMiddleware, res: Response) => {
//     try {

//     } catch (error : any) {
//         res.status(500).json({
//             message: error.message
//         });
//     }
// }