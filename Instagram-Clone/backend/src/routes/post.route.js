const express = require("express")
const postRoute = express.Router()
const postController = require('../controllers/post.controller')
const multer = require('multer')
const upload = multer({storage: multer.memoryStorage()})
const identifyUser = require('../middlewares/auth.middleware')


//Creating a post
// POST '/api/post'
postRoute.post('/',identifyUser,upload.single('image'),postController.createPostContoller)

//Get post of current user
// GET '/api/post'
postRoute.get('/',identifyUser,postController.getPostController)

// Get with id
// GET /api/post/details/:postId
// return an detail about specific post with the id. also check whether the post belongs to the user that the request come from
postRoute.get('/details/:postId',identifyUser,postController.getPostDetailsController)

/**
 * @route POST /api/post/like/:id
 * @desc 'Like the post if available'
 */
postRoute.post('/like/:postId',identifyUser,postController.likeController)

/**
 * @route GET /api/post/feed
 * @desc Get all posts to show in feed
 */
postRoute.get('/feed',identifyUser,postController.getFeedController)

module.exports = postRoute