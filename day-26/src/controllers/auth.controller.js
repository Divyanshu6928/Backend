function registerController(req,res){
    res.status(201).json({
        message : "Registered sucessfully"
    })
}

module.exports = {
    registerController
}