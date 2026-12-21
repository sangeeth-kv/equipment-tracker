import app from "./app.js";
import { connectDB, disconnectDB } from "./config/database.js";
import { env } from "./config/env.js";
import { createServer } from "node:http";


const PORT=env.PORT;
const httpServer = createServer(app);

const startServer = async (): Promise<void> => {
    try {
        await connectDB();

        httpServer.listen(PORT,()=>console.log(" SERVER STARTED"))  

    } catch (error) {
        console.log(error)
        process.exit(1)
    }
};

const shutdown = async (signal: string): Promise<void> => {
    try {
        console.log("SIGNAL : ",signal)

        await new Promise<void>((res,rej)=>{
            httpServer.close((err)=>{
                if(err){
                    rej(err);
                    return;
                }
                res();
            })
        })

    } catch (error) {
        console.log("SHUTDOWN ERROR : ", error)
        process.exitCode=1;
    }finally{
        try {
            await disconnectDB();
        } catch (error) {
            console.error("MongoDB disconnection failed:", error);
            process.exitCode = 1;
        }
    }
};


startServer();

process.once("SIGINT", () => {
    void shutdown("SIGINT");
});

process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
});

