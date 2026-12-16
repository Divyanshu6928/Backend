const express = require("express")
const authRoute = express.Router()
const authController = require('../controllers/auth.controller')
const { registerValidation } = require("../validation/auth.validator")


authRoute.post('/register',registerValidation,authController.registerController)

module.exports = authRoute