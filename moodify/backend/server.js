require('dotenv').config()
const app = require('./src/app');
const connectToDb = require('./src/config/database');
const redis = require('./src/config/cache')


app.listen(3000,()=>{
    console.log("Server running on port 3000");
    connectToDb()
})