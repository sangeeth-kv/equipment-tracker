import app,{ registerRoutes } from "./app.js";
import { connectDB, disconnectDB } from "./config/database.js";
import { env } from "./config/env.js";
import { createServer } from "node:http";
import { initializeSocket } from "./sockets/socket.js";


const PORT=env.PORT;
const httpServer = createServer(app);
const io = initializeSocket(httpServer);
registerRoutes(io);

const startServer = async (): Promise<void> => {
    try {
        await connectDB();

        httpServer.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`))  

    } catch (error) {
        console.log(error)
        process.exit(1)
    }
};

const shutdown = async (signal: string): Promise<void> => {
    try {
        console.log("SIGNAL : ",signal)

       await io.close();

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

httpServer.on("error", (error) => {
    console.error("HTTP server error:", error);
    process.exitCode = 1;
    void shutdown("HTTP_SERVER_ERROR");
});

startServer();

process.once("SIGINT", () => {
    void shutdown("SIGINT");
});

process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
});

