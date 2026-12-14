const userModel = require("../models/user.model");
const bcrypt = require('bcryptjs')
const jwt = require("jsonwebtoken");
// const blacklistModel = require("../models/blacklist.model");
const redis = require('../config/cache')

async function registerController(req,res){
    const {name,username,email,password} = req.body;
    
    const isUserExist = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isUserExist){
        return res.status(400).json({
            message : "User with this mail or username already exist."
        })
    }

    const hash = await bcrypt.hash(password,10)

    
    const user = await userModel.create({
        name,
        username,
        email,
        password:hash
    })
    
    const token = jwt.sign({
        id:user._id,
        username:user.username
    },process.env.JWT_SECRET_KEY,{expiresIn:'3d'})

    res.cookie("token",token)

    res.status(201).json({
        message : "User registered successfully",
        user
    })
}

async function loginContoller(req,res){
    const {identifier,password} = req.body;

    const user = await userModel.findOne({
        $or:[
            {username:identifier},
            {email:identifier}
        ]
    })

    if(!user){
        return res.status(400).json({
            message : "Invalid Credentials"
        })
    }

    const isPasswordValid = await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid Credentials"
        })
    }

    const token = jwt.sign({
        id:user._id,
        username:user.username
    },process.env.JWT_SECRET_KEY,{expiresIn:'3d'})

    res.cookie("token",token)

    res.status(200).json({
        message:"Login successfull",
        user
    })



}

async function logoutController(req,res){
    const token = req.cookies.token

    res.clearCookie("token");

    await redis.set(token,Date.now().toString(),"EX",60*60)

    // await blacklistModel.create({
    //     token
    // })

    res.status(200).json({
        message:"User logout successfully"
    })
    
}

async function getMeContoller(req,res){
    const user = await userModel.findById(req.user.id)
    return res.status(200).json({
        message : "Data fetched successfully",
        user
    })
}



module.exports = {
    registerController,
    loginContoller,
    getMeContoller,
    logoutController
}