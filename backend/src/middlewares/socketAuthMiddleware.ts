import type { Socket } from "socket.io";
import { parse } from "cookie";
import { verifyToken } from "../utils/jwt.js";



export const socketAuthenticate=(socket:Socket,next:(err?:Error)=>void)=>{
    try{   

        const cookies=parse(socket.handshake.headers.cookie ?? "");

        const token = cookies.accessToken;

        if(!token){
            return next(new Error("Authentication required"));
        }


        const decoded = verifyToken(token);

        socket.data.userId = decoded.userId;

        console.log("Authenticated user:", socket.data.userId);

        next();


    }catch(err){
        next(new Error("Unauthorized"));
    }
}