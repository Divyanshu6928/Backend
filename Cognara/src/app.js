const express = require("express")
const app = express()
const cookieParser = require("cookie-parser")
const authRoute = require("./routes/auth.route")

app.use(express.json())
app.use(cookieParser())

// Routes
app.use("/api/auth",authRoute)

module.exports = app