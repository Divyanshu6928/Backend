const express = require("express")
const postRoute = express.Router()
const postController = require('../controllers/post.controller')
const multer = require('multer')
const upload = multer({storage: multer.memoryStorage()})


//Creating a post
// POST '/api/post'
postRoute.post('/',upload.single('image'),postController.createPostContoller)

//Get post of current user
// GET '/api/post'
postRoute.get('/',postController.getPostController)

// Get with id
// GET /api/post/details/:postId
// return an detail about specific post with the id. also check whether the post belongs to the user that the request come from
postRoute.get('/details/:postId',postController.getPostDetailsController)

module.exports = postRoute