import {sendEmail} from '../services/mail.service.js'
import {userModel} from '../models/user.model.js';
import jwt from 'jsonwebtoken'

export async function registerController(req,res){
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
    },process.env.JWT_SECRET_KEY, { expiresIn: '7d' })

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
                    <a href="https://cognara-3zna.onrender.com//api/auth/verify-email?token=${emailVerificationToken}"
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

export async function loginController(req,res) {
    const {identifier,password} = req.body;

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

export async function getMeController(req, res) {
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

export async function verifyEmailController(req,res){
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
                <!DOCTYPE html>
                <html lang="en">
                    <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>Email verified | Cognara</title>
                    </head>
                    <body style="margin:0; padding:0; background-color:#f7f7f5; font-family:Arial,sans-serif; color:#191919;">
                    <div style="min-height:100vh; padding:24px; box-sizing:border-box; display:flex; align-items:center; justify-content:center;">
                        <div style="width:100%; max-width:460px; padding:40px 32px; box-sizing:border-box; text-align:center; background-color:#ffffff; border:1px solid #e5e5e5; border-radius:18px; box-shadow:0 8px 30px rgba(0,0,0,0.05);">
                        <img
                            src="https://ik.imagekit.io/ozdackfq4/Cognara%20Purple%20Ribbon%20Logo%20(1).png"
                            alt="Cognara"
                            style="display:block; width:auto; height:56px; max-width:100%; margin:0 auto 32px;"
                        />

                        <div style="width:64px; height:64px; margin:0 auto 20px; border-radius:50%; background-color:#f3e8ff; color:#7e22ce; font-size:30px; line-height:64px;">
                            ✓
                        </div>

                        <h1 style="margin:0 0 12px; font-size:26px; line-height:1.3; font-weight:600;">
                            Email verified successfully!
                        </h1>

                        <p style="margin:0; color:#737373; font-size:15px; line-height:1.7;">
                            Your email has been verified. You can now sign in to your Cognara account.
                        </p>

                        <a
                            href="https://cognara-3zna.onrender.com/login"
                            style="display:block; margin-top:28px; padding:14px 20px; border-radius:10px; background-color:#191919; color:#ffffff; text-decoration:none; font-size:15px; font-weight:600;"
                        >
                            Go to login
                        </a>

                        <p style="margin:24px 0 0; color:#a3a3a3; font-size:12px;">
                            Thanks for joining Cognara.
                        </p>
                        </div>
                    </div>
                    </body>
                </html>
                `;

        return res.send(html)
    }catch(err){
        return res.status(400).json({
            message: "Invalid or expired token",
            success: false,
            err: err.message
        })
    }
        
}

