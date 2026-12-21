
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';

import app from './src/app.js';
import connectToDb from './src/config/database.js';
import { initServer } from './src/sockets/server.socket.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

const frontendPath = path.join(
    __dirname,
    "../frontend/dist"
);

// Serve frontend static files
app.use((await import('express')).default.static(frontendPath));

// Create HTTP server
const httpServer = http.createServer(app);

// Initialize Socket.IO
initServer(httpServer);

// React Router fallback (Express 5)
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

async function startServer() {
    try {
        await connectToDb();

        httpServer.listen(PORT, () => {
            console.log(`Server running successfully at port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}

startServer();
