const express = require("express")
const cookieParser = require('cookie-parser')
const authRoute = require('./routes/auth.route')
const songRoute = require('./routes/song.route')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: [
        "https://backend-one-iota-65.vercel.app",
        "https://backend-cpnx6vnww-divyanshu-guptas-projects.vercel.app"
    ],
    credentials: true
}));

app.use('/api/auth',authRoute)
app.use('/api/song',songRoute)

module.exports = app