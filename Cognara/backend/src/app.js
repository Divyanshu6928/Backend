import express from 'express';
import cookieParser from 'cookie-parser';
import authRoute from './routes/auth.route.js';
import chatRoute from './routes/chat.route.js';
import morgan from "morgan"
import cors from "cors"

const app = express();

// Middlewares
app.use(express.json())
app.use(cookieParser())
app.use(morgan("dev"))
app.use(cors({
    origin:"https://cognara-3zna.onrender.com/",
    credentials:true
}))

// Routes
app.use("/api/auth",authRoute)
app.use("/api/chats", chatRoute)

export default app