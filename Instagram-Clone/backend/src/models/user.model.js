// name, username, email, password, bio, profileImage

const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:[true,"Username must be unique"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email must be unique"]
    },
    password:String,
    bio:String,
    profileImg:{
        type:String,
        default:"https://ik.imagekit.io/ozdackfq4/12225935.png"
    }
})

const userModel = mongoose.model("user",userSchema)

module.exports = userModel