
require("dotenv").config();

const path = require("path");
const app = require("./src/app");
const connectToDb = require("./src/config/database");
const redis = require("./src/config/cache");

const PORT = process.env.PORT || 3000;

const frontendPath = path.join(__dirname, "../frontend/dist");

// Serve React frontend
app.use(require("express").static(frontendPath));

// React Router fallback (Express 5)
app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

async function startServer() {
    try {
        await connectToDb();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
