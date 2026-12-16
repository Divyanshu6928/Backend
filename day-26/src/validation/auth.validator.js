const {body,validationResult} = require("express-validator")

function validate(req,res,next){
    const errors = validationResult(req)

    if(errors.isEmpty()){
        next()
    }

    res.status(400).json({
        errors:errors.array()
    })

}

const registerValidation = [
    body('username').isString().withMessage("Username must be a string"),
    body('email').isEmail().withMessage("Username must be a valid email"),
    validate
] 

module.exports = {registerValidation}