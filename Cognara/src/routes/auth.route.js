import express from "express"
import { Router } from "express";
import { registerController, loginController, getMeController, verifyEmailController } from "../controllers/auth.controller.js";
import { registerValidator, loginValidator } from "../validators/auth.validation.js";
import { validateUser } from "../middlewares/auth.middleware.js";

const authRoute = Router()

authRoute.post("/register",registerValidator,registerController)

authRoute.post("/login",loginValidator,loginController)

authRoute.get('/get-me',validateUser,getMeController)

authRoute.get("/verify-email",verifyEmailController)


export default authRoute;