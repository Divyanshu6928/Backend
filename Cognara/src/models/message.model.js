const mongoose = require("mongoose").default


const messageSchema = mongoose.Schema({
    chat:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"chats",
        required:[true, "Chat is required"]
    },
    content:{
        type:String,
        required:[true, "Content is required to store a message"]
    },
    role:{
        type:String,
        enum:["user","ai"],
        required:[true,"Role is required to store a message"]
    }},{
        timestamps:true
})

const messageModel = mongoose.model("message",messageSchema)

module.exports = messageModel