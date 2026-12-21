import cors,{type CorsOptions} from "cors"
import { env } from "../config/env.js"

const allowedOrigins=new Set([
    env.CLIENT_URL
])

const options:CorsOptions={
    origin(origin,cb){
        cb(
            null,
            !origin ? false : allowedOrigins.has(origin) ? origin :false,
        );
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
}

export const corsMiddleware = cors(options);