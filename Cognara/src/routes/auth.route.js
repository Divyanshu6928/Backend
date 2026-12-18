const express = require("express")
const authRoute = express.Router()
const {validateUser} = require('../middlewares/auth.middleware')
const authController = require('../controllers/auth.controller')
const {registerValidator,loginValidator} = require("../validators/auth.validation")

authRoute.post("/register",registerValidator,authController.registerController)

authRoute.post("/login",loginValidator,authController.loginController)

authRoute.get('/get-me',validateUser,authController.getMeController)

authRoute.get("/verify-email",authController.verifyEmailController)


module.exports = authRoute