require("dotenv").config();

const app = require("./src/app");
const connectToDb = require("./src/config/database");
const { testAI } = require("./src/services/ai.service");

async function startServer() {
    try {
        await connectToDb();

        app.listen(3000, () => {
            console.log("Server running successfully at port 3000");
        });

        console.log("Testing Gemini...");
        await testAI();
        console.log("Gemini test completed!");;

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();