const express = require("express")
const authController = require('../controllers/auth.controller')
const authMiddleware = require('../middlewares/auth.middleware')

const authRoute = express.Router()

authRoute.post('/register',authController.registerController)

authRoute.post('/login',authController.loginContoller)

authRoute.get('/logout',authMiddleware.identifyUser,authController.logoutController)

authRoute.get('/test',(req,res)=>{
    console.log("Api working");
    
})

authRoute.get('/get-me',authMiddleware.identifyUser,authController.getMeContoller)

module.exports = authRoute