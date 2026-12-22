import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
import { env } from "../config/env.js";



export const initializeSocket = (httpServer: HttpServer) => {
    
    const io=new Server(httpServer,{
        cors:{
            origin:env.CLIENT_URL,
            credentials:true
        }
    })

    io.on("connection",(socket)=>{
        console.log("Client connected",socket.id);

        socket.on("disconnect",(reason)=>{
            console.log("client disconnected :=> ",socket.id,reason)
        })
    })

    return io;
};