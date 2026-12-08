const mongoose = require('mongoose')

const connectTob = (()=>{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected to db successfully");
        
    })
})

module.exports = connectTob