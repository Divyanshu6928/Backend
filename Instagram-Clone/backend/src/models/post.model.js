const mongoose = require("mongoose")

const postSchema = mongoose.Schema({
    caption:{
        type:String,
        default:""
    },
    imgUrl:{
        type:String,
        required:[true, "Image is required to create post"]
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,     //ye user waale model se le rhe hain data
        ref:'user',
        required:[true, "User id is required to create post"]
    }

})

const postModel = mongoose.model("post",postSchema)

module.exports = postModel