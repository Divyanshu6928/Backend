const express = require('express')
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const authRoute = express.Router()

const crypto = require('crypto')

authRoute.post('/register',async(req,res)=>{
    const {name,email,password} = req.body;

    const isUserExist = await userModel.findOne({email})
    if(isUserExist){
        return res.status(409).json({
            "msg" : "User already exist"
        })
    }

    const user = await userModel.create({
        name,
        email,
        password:crypto.createHash('sha256').update(password).digest('hex')
    })

    const token = jwt.sign({
        id : user._id
    },process.env.JWT_SECRET_KEY,{expiresIn:'1h'})

    res.cookie("token",token)

    res.status(201).json({
        "msg" : "Registration successfull",
        "user" :{
            "name" : user.name,
            "email" : user.email
        }
    })

})

authRoute.get('/get-me',async(req,res)=>{
    const token = req.cookies.token

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

    const user = await userModel.findById(decoded.id)

    res.status(200).json({
        "name" : user.name,
        "email" : user.email
    })
})

authRoute.post('/login',async(req,res)=>{
    const {email,password} = req.body;

    const user = await userModel.findOne({email})
    if(!user){
        return res.status(404).json({
            "msg": "Sorry,User not found. Please register first"
        })
    }

    const hash = crypto.createHash('sha256').update(password).digest('hex')
    const isPassword = hash === user.password;

    if(!isPassword){
        return res.status(409).json({
            "msg": "Invalid Password"
        })
    }

    const token = jwt.sign({
        "id" : user._id
    },process.env.JWT_SECRET_KEY,{expiresIn:'1h'})

    res.cookie("token",token)

    res.status(200).json({
        "msg":"Login Successfull",
        "user" :{
            "name" : user.name,
            "email" : user.email
        }
    })
})

module.exports = authRoute