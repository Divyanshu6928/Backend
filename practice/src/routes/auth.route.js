const express = require("express")
const userModel = require('../models/user.model')
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const UserModel = require("../models/user.model")
const crypto = require("crypto")
// const { decode } = require("punycode")

const authRoute = express.Router()

authRoute.post('/register', async (req, res)=>{
    const {name, email, password} = req.body

    const isUserExist = await userModel.findOne({email})
    
    if(isUserExist){
        return res.status(409).json({
            "message" : "User with this mail already exist"
        })
    }

    const hashedPassword = crypto.createHash("sha256").update(password).digest("hex")


    const user = await UserModel.create({
        name, email, password : hashedPassword
    })

    const token = jwt.sign({
        id : user._id,
        email : user.email
    },process.env.SECRET_KEY)

    res.cookie("token",token)

    res.status(201).json({
        "message" : "User registered successfully",
        user,
        token
    })
})

authRoute.get('/get-me', async (req,res)=>{
    // console.log(req.cookies.token);
    const token = req.cookies.token

    if(!token){
        return res.status(404).json({
            "message" : "User with this mail is not found"
        })
    }
    
    const decoded = jwt.verify(token,process.env.SECRET_KEY)
    const user = await UserModel.findById(decoded.id)

    if(!user){
        return res.status(404).json({
            "message" : "User with this mail is not found"
        })
    }

    res.status(200).json({
        "message" : "User found successfully",
        "user" :{
            "name" : user.name,
            "email" : user.email
        }
    })
})

authRoute.post('/login',async (req,res)=>{
    const {email, password} = req.body
    
    const user = await UserModel.findOne({email})

    if(!user){
        return res.status(404).json({
            "message": "User not found with this email address"
        })
    }

    const hashedPassword = crypto.createHash('sha256').update(password).digest("hex")
    const isValidPassword = hashedPassword == user.password

    if(!isValidPassword){
        return res.status(401).json({
            "message": "Incorrect Password. Try again.."
        })
    }

    const token = jwt.sign({
        id : user._id,
        email : user.email
    },process.env.SECRET_KEY)

    res.cookie("token",token)

    res.status(201).json({
        "message" : "User logged in successfully",
        "user" :{
            "name" : user.name,
            "email" : user.email
        }
    })
})


module.exports = authRoute