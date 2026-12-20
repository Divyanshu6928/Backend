import dotenv from 'dotenv';
import app from './src/app.js';
import connectToDb from './src/config/database.js';
import http from "http"
import {initServer} from './src/sockets/server.socket.js'

dotenv.config();

const httpServer = http.createServer(app);
initServer(httpServer)

async function startServer() {
    try {
        await connectToDb();

        httpServer.listen(3000, () => {
            console.log("Server running successfully at port 3000");
        });


    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();