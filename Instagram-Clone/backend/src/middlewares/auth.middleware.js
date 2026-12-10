const jwt = require('jsonwebtoken')

function identifyUser(req, res, next) {

    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        })
    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        )

        req.user = decoded
        // console.log(req.user.username);
        
        next()

    } catch (err) {

        return res.status(401).json({
            message: "User not authorized"
        })
    }
}

module.exports = identifyUser