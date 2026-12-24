import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";


export const authenticate = (req: Request,res: Response,next: NextFunction) => {

    const token = req.cookies?.accessToken;

    if (!token || typeof token !== "string") {
        throw new AppError("Authentication required", 401);
    }

    const decoded = verifyToken(token);

    res.locals.userId = decoded.userId;

    next();
    
};