import dotenv from 'dotenv';
import app from './src/app.js';
import connectToDb from './src/config/database.js';
import { testAI } from './src/services/ai.service.js';

dotenv.config();

async function startServer() {
    try {
        await connectToDb();

        app.listen(3000, () => {
            console.log("Server running successfully at port 3000");
        });

        console.log("Testing Gemini...");
        // console.log(
        //     "Gemini API key loaded:",
        //     (process.env.GOOGLE_API_KEY)
        //     );

        await testAI();
        console.log("Gemini test completed!");;

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();