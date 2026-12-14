const mongoose = require("mongoose")

const songSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    songUrl:{
        type:String,
        required :[true,"Song is required"]
    },
    posterUrl:{
        type:String,
        required :[true,"Song is required"]
    },
    mood:{
        type:String,
        enum:{
            values :['sad','happy','surprised'],
            message : 'Enum values are required'
        },
        required:[true,"Mood is required to set song"]
    }
})

const songModel = mongoose.model("songs",songSchema)

module.exports = songModel