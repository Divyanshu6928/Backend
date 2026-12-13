const jwt = require('jsonwebtoken');
const blacklistModel = require('../models/blacklist.model');
const redis = require('../config/cache')

async function identifyUser(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(400).json({
            message:"Token not found"
        })
    }

    const isBlacklisted = await redis.get(token)

    if(isBlacklisted){
        return res.status(400).json({
            message:"Invalid token"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
        req.user = decoded
        next()
    }catch(err){
        return res.status(400).json({
            message : "Invalid token"
        })
    }
}

module.exports = {identifyUser}