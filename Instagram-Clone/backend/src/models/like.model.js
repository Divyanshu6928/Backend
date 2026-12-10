const mongoose = require("mongoose")

const likeSchema = mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"post",
        required: [ true, "post id is required for creating a like" ]
    },
    likedBy:{
        type:String,
        required: [ true, "username is required for creating a like" ]
    },
},{
    timstamps:true
})

likeSchema.index({post : 1, likedBy : 1},{unique:true})

const likeModel = mongoose.model("likes",likeSchema)

module.exports = likeModel