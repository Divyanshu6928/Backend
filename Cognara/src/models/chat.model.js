const mongoose = require("mongoose").default

const chatSchema = mongoose.Schema({
    username:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true, "Username is required"]
    },
    title:{
        type:String,
        default:"New Chat",
        trim:true
    }},{
        timestamps:true
})

const chatModel = mongoose.model("chats",chatSchema)

module.exports = chatModel