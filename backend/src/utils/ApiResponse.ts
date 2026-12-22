import type { Response } from "express";

interface ApiResponseBody<T> {
    success: boolean;
    message: string;
    data: T;
}


export const sendResponse= <T>(res:Response,statusCode:number,message:string,data:T)=>{

    const response: ApiResponseBody<T> = {
        success: true,
        message,
        data
    };
    return res.status(statusCode).json(response)
}