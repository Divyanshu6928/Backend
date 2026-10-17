require('dotenv').config()
const app = require("./src/app");
const connectToDB = require('./src/config/database');

connectToDB()

app.listen(3000,()=>{
    console.log("Server running successfully at port 3000");
    
})