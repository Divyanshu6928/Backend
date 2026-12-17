const mongoose = require("mongoose")

const connecttoDb= async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_DB_URI)
    .then(()=>{
        console.log("Connected to db successfully");
        
    })}catch(err){
        console.log(err);
    }
    
}

module.exports=connecttoDb