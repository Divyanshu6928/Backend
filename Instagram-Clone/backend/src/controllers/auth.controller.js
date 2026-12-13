const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')


async function registerController(req,res){
    const {name, email, username, password ,bio, profileImg} = req.body;
    const isUserExist = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isUserExist){
        return res.status(409).json({
            message : "User already Exists." + (isUserExist.email == email ? ' Email Already Exists' : ' Username already exists')
        })
    }

    hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        name:name,
        email:email,
        username:username,
        password:hash,
        bio:bio,
        profileImg:profileImg
    })

    const token = jwt.sign(
        {
            id:user._id,
            username:user.username
        },process.env.JWT_SECRET_KEY,{expiresIn:'1h'}
    )

    res.cookie("token",token)

    res.status(201).json({
        message : "User registered successfully",
        user : {
            name : user.name,
            username : user.username,
            email : user.email,
            bio : user.bio,
            profileImg : user.profileImg
        }
    })
}

async function loginController(req,res){
    const {username,email,password} = req.body;

    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(404).json({
            message : "User not found. Please register first"
        })
    }

    const isValidPassword = await bcrypt.compare(password,user.password)

    if(!isValidPassword){
        return res.status(409).json({
            message:"Invalid Password"
        })
    }

    const token = jwt.sign({
        id:user._id,
        username:user.username
    },process.env.JWT_SECRET_KEY,{expiresIn:'1h'})

    res.cookie("token",token)

    res.status(200).json({
        message:"USer logged in successfully",
        user: {
            name : user.name,
            email :user.email,
            bio:user.bio,
            profileImg : user.profileImg
        }
    })
}

async function getMeContoller(req,res){
    const userId = req.user.id

    const user = await userModel.findById(userId)

    res.status(200).json({
        name:user.name,
        username:user.username,
        email:user.email,
        bio:user.bio,
        profileImg:user.profileImg
    })
}

module.exports ={
    registerController,
    loginController,
    getMeContoller
}