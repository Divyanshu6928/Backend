import express from "express"
import { Router } from 'express';
import { validateUser } from '../middlewares/auth.middleware.js';
import authController from '../controllers/auth.controller.js';
import { registerValidator, loginValidator } from '../validators/auth.validation.js';

const authRoute = Router()

authRoute.post("/register",registerValidator,authController.registerController)

authRoute.post("/login",loginValidator,authController.loginController)

authRoute.get('/get-me',validateUser,authController.getMeController)

authRoute.get("/verify-email",authController.verifyEmailController)


module.exports = authRoute