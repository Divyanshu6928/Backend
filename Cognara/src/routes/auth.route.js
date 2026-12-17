const express = require("express")
const authRoute = express.Router()
const authController = require('../controllers/auth.controller')
const {registerValidator,loginValidator} = require("../validators/auth.validation")

authRoute.post("/register",registerValidator,authController.registerController)


module.exports = authRoute