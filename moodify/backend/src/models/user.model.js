const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    name :{
        type:String,
        required:[true,'Name is required'],
    },
    username :{
        type:String,
        required:[true,'Username is required'],
        unique:[true,'Username must be unique']
    },
    email :{
        type:String,
        required:[true,'Email is required'],
        unique:[true,'Username must be unique']
    },
    password :{
        type:String,
        required:[true,'Password is required'],
    }
})

const userModel = mongoose.model('users',userSchema)

module.exports = userModel