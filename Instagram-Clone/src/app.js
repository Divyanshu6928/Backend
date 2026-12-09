const express = require('express')
const app = express()
const authRoute = require('./routes/auth.route')
const postRoute = require('./routes/post.route')
const cookieParser = require('cookie-parser')

app.use(express.json())
app.use(cookieParser())
app.use('/api/auth',authRoute)
app.use('/api/post',postRoute)



module.exports = app