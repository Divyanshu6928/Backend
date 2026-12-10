const express = require('express')
const authRoute = express.Router()
const authController = require('../controllers/auth.controller')

// Register
authRoute.post('/register', authController.registerController)

// login
authRoute.post('/login',authController.loginController)

module.exports = authRoute