const {sendEmail} = require('../services/mail.service')
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")

async function registerController(req,res){
    const {name,username,email,password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ { email }, { username } ]
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User with this email or username already exists",
            success:false,
            err:"User already exists"
        })
    }

    const user = await userModel.create({ name, username, email, password })

    const emailVerificationToken = jwt.sign({
        id:user._id,
        email:user.email
    },process.env.JWT_SECRET_KEY)

    /**
     * Node mailer implement karna hai
     * User will receive a mail in their inbox they will click the link which will be sent along the mail
     * Then, the verified status of that user will be marked as true
     */

    await sendEmail({
        to: email,
        subject: "Welcome to Cognara!",
        html: `
                <div style="font-family:Arial,sans-serif; max-width:500px; margin:auto; padding:25px; color:#333;">
                    <h2 style="color:#171717;">Welcome to Cognara, ${username}! 👋</h2>
                    <p>Thanks for joining us. We're excited to have you on board!</p>
                    <p>Please verify your email to activate your account.</p>
                    <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}"
                    style="display:inline-block; padding:12px 24px; background:#171717; color:white; text-decoration:none; border-radius:6px;">
                    Verify Email
                    </a>
                    <p style="font-size:13px; color:#777; margin-top:25px;">
                        Didn't register? Simply ignore this email.
                    </p>
                    <p>Best regards,<br><strong>Cognara Team</strong></p>
                </div>
        `
    })

    res.status(201).json({
        message : "User resgistered successfully",
        success:true,
        user
    })
    
}

async function loginController(req,res) {
    const{identifier,password} = req.body;

    const user = await userModel.findOne({
        $or:[
            {username:identifier},
            {email:identifier}
        ]
    })

    if(!user){
        return res.status(400).json({
            message:"Invalid username or email",
            success:false,
            error:"User not found"
        })
    }

    const isPasswordExist = await user.comparePassword(password)

    if(!isPasswordExist){
        return res.status(400).json({
            message:"Invalid password",
            success:false,
            error:"Password is not correct"
        })
    }

    if(!user.isVerified){
        return res.status(400).json({
            message:"Pease verify your email before login",
            success:false,
            error:"Email is not verified"
        })
    }

     const token = jwt.sign({
        id: user._id,
        username: user.username,
    }, process.env.JWT_SECRET_KEY, { expiresIn: '7d' })

    res.cookie("token", token)

    res.status(200).json({
        message: "Login successful",
        success: true,
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

async function getMeController(req, res) {
    const userId = req.user.id;

    const user = await userModel.findById(userId).select("-password");

    if (!user) {
        return res.status(404).json({
            message: "User not found",
            success: false,
            err: "User not found"
        })
    }

    res.status(200).json({
        message: "User details fetched successfully",
        success: true,
        user
    })
}


async function verifyEmailController(req,res){
    const token = req.query.token;
    // res.cookie(token)
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)

        const user = await userModel.findOne({email:decoded.email})

        if(!user){
            return res.status(400).json({
                message: "Invalid token",
                success:false,
                error:"User not found"
            })
        }

        user.isVerified = true;
        user.save()

        const html = `
                <h1>Email Verified Successfully!</h1>
                <p>Your email has been verified. You can now log in to your account.</p>
                <a href="http://localhost:3000/login">Go to Login</a>  `

        return res.send(html)
    }catch(err){
        return res.status(400).json({
            message: "Invalid or expired token",
            success: false,
            err: err.message
        })
    }
        
}

module.exports ={
    registerController,
    verifyEmailController,
    loginController,
    getMeController
}