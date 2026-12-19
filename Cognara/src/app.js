import express from 'express';
import cookieParser from 'cookie-parser';
import authRoute from './routes/auth.route.js';

const app = express();

// Middlewares
app.use(express.json())
app.use(cookieParser())

// Routes
app.use("/api/auth",authRoute)

module.exports = app