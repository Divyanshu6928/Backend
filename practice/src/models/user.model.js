const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:[true, "User with this email already exist"],
        
    },
    password:String
})

const UserModel = mongoose.model("users",UserSchema)

module.exports = UserModel