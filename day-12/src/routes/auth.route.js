const UserModel = require("../models/user.model");
const express = require("express")
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")

const authRoute = express.Router()

authRoute.post('/register', async (req,res)=>{

    const {name,email,password} = req.body
    const isAlreadyExist = await UserModel.findOne({email})

    if(isAlreadyExist){
        return res.status(409).json({
            message : "User with this email already exist"
        })
    }

    
    const user = await UserModel.create({
        name,email,password
    })
    
    const token = jwt.sign(
        {
            id:user._id,
            email: user.email
        },
        process.env.JWT_TOKEN
    )
    
    res.cookie("jwt_token", token)

    res.status(201).json({
        message : "user created",
        user,
        token
        
    })
})

module.exports = authRoute