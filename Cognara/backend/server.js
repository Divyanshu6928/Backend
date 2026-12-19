import dotenv from 'dotenv';
import app from './src/app.js';
import connectToDb from './src/config/database.js';

dotenv.config();

async function startServer() {
    try {
        await connectToDb();

        app.listen(3000, () => {
            console.log("Server running successfully at port 3000");
        });


    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();