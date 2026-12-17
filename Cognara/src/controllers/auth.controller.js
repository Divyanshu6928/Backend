

async function registerController(req,res){
    const {name,username,email,password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ { email }, { username } ]
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User with this email or username already exists",
            success:false,
            err:"User already exists"
        })
    }

    const user = await userModel.create({ name, username, email, password })

    /**
     * Node mailer implement karna hai
     * User will receive a mail in their inbox they will click the link which will be sent along the mail
     * Then, the verified status of that user will be marked as true
     */
    
}

module.exports ={
    registerController
}