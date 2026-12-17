const mongoose = require("mongoose").default
const bcrypt = require("bcryptjs");

const userSchema = mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:[true, "Name is required"]
    },
    username:{
        type:String,
        trim:true,
        unique:[true,"Username must be unique"],
        required:[true, "Username is required"]
    },
    email:{
        type:String,
        lowercase:true,
        trim:true,
        unique:[true,"Email must be unique"],
        required:[true, "Email is required"]
    },
    password:{
        type:String,
        minlength:[6,"Password must be atleast of 6 letters"],
        required:[true, "Email is required"]
    },
    isVerified:{
        type:Boolean,
        default:false,        
    }},{
        timestamps:true
})

/**
 * Here , we are using a middleware which whenever password changes or modified it converts the plaintext to 
 * hashed password and store in database.
 * .pre()
 */
userSchema.pre('save',async function(){
    if(!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password,10)
})

/**
 * Here, we are using .methods() function which says that whatever function i write using method() here will be 
 * available anywhere all through the app and I can use it directly.
 * 
 * Here, I am using to compare the password which will be mostly used when users will perform login operation
 */
userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password)
}

const userModel = mongoose.model("users",userSchema)

module.exports = userModel