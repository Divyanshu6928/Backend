const mongoose = require("mongoose")
const env = require("dotenv")

const connectToDb = () =>{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected to database....");
        
    })
}

module.exports = connectToDb