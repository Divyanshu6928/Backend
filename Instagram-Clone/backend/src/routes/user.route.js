const express = require("express")
const userRoute = express.Router()
const validateUser = require('../middlewares/auth.middleware')
const userController = require('../controllers/user.controller')

/**
 * @route POST '/api/user/follow/:username
 */
userRoute.post('/follow/:username',validateUser,userController.followController)

/**
 * @rote POST '/api/user/unfollow/:username
 */
userRoute.post('/unfollow/:username',validateUser,userController.unfollowController)


/**
 * @route PATCH '/api/user/acceptFollowRequest/:username'
 * @disc 'If status is pending find the follower and accept the Follow Request'
 */

userRoute.patch('/acceptFollowRequest/:username',validateUser,userController.acceptFollowRequestController)


/**
 * @route PATCH '/api/user/rejectFollowRequest/:username'
 * @disc 'If status is pending find the follower and reject the Follow Request'
*/
userRoute.patch('/rejectFollowRequest/:username',validateUser,userController.rejectFollowRequestController)

module.exports = userRoute