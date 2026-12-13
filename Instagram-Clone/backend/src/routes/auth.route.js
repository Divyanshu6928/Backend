const express = require('express')
const authRoute = express.Router()
const authController = require('../controllers/auth.controller')
const identifyUser = require('../middlewares/auth.middleware')

// Register
authRoute.post('/register', authController.registerController)

// login
authRoute.post('/login',authController.loginController)

//get-me
authRoute.get('/get-me',identifyUser,authController.getMeContoller)

module.exports = authRoute