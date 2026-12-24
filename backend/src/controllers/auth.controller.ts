import type { Request, Response } from "express";
import type { AuthService } from "../services/auth.service.js";
import { env } from "../config/env.js";
import { sendResponse } from "../utils/ApiResponse.js";

export class AuthController {
    private readonly authService: AuthService;

    constructor(authService: AuthService) {
        this.authService = authService;
    }

    login = async (_req: Request, res: Response) => {

        const {email,password}=res.locals.body

        const { token, user } =await this.authService.login(email,password);

        res.cookie("accessToken",token,
            {httpOnly:true,secure:env.NODE_ENV==="production",sameSite:"lax",maxAge:env.JWT_EXPIRES_IN *1000,path:"/"}
        );

        return sendResponse(res,200,"Login success",user)
    };

    logout = async (_req: Request, res: Response) => {

        res.clearCookie("accessToken",{
            httpOnly:true,secure:env.NODE_ENV==="production",sameSite:"lax",path:"/"
        })

        return sendResponse(res,200,"Logout successfull",null)
    };

    getCurrentUser = async (_req: Request, res: Response) => {

        const userId=res.locals.userId

        const user=await this.authService.getCurrentUser(userId)

        return sendResponse(res,200,"User fetched",user)

    };
}