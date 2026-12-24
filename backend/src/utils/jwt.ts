import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import z from "zod";
import { AppError } from "./AppError.js";


interface TokenPayload {
    userId: string;
}

const tokenPayloadSchema = z.object({
    userId: z.string().regex(/^[a-fA-F0-9]{24}$/),
    exp: z.number().int().positive(),
});



export const generateToken = (userId: string): string => {
    const token = jwt.sign({userId},env.JWT_SECRET,{
            algorithm: "HS256",
            expiresIn: env.JWT_EXPIRES_IN,
        })
    return token;
};

export const verifyToken = (token: string): TokenPayload => {

    try{

        const decoded = jwt.verify(token, env.JWT_SECRET, {
            algorithms: ["HS256"],
        });

        const result = tokenPayloadSchema.safeParse(decoded);

        if (!result.success) {
            throw new AppError("Invalid token", 401);
        }

         return {
            userId: result.data.userId,
        };

    }catch(error){

        if (error instanceof jwt.TokenExpiredError) {
            throw new AppError("Token expired", 401);
        }

        if (error instanceof jwt.JsonWebTokenError) {
            throw new AppError("Invalid token", 401);
        }

        throw error;
    }

};