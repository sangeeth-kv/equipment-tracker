import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
import { env } from "../config/env.js";
import { socketAuthenticate } from "../middlewares/socketAuthMiddleware.js";


export const initializeSocket = (httpServer: HttpServer) => {
    
    const io=new Server(httpServer,{
        cors:{
            origin:env.CLIENT_URL,
            credentials:true
        }
    })

    io.use(socketAuthenticate);

    io.on("connection",(socket)=>{
        console.log("Client connected",socket.id);

        socket.on("disconnect",(reason)=>{
            console.log("client disconnected :=> ",socket.id,reason)
        })
    })

    return io;
};