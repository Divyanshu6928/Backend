
const followModel = require('../models/follow.model');
const userModel = require('../models/user.model');

async function followController(req,res){
    const username = req.user.username
    const followeeusername = req.params.username

    console.log(followeeusername);
    
    if(followeeusername === username){
        return res.status(409).json({
            message : "You can't follow your own id"
        })
    }

    const isFolloweeExist = await userModel.findOne({
        username:followeeusername
    })

    if(!isFolloweeExist){
        return res.status(404).json({
            message : "User not found with this username"
        })
    }

    const isAlreadyFollowed = await followModel.findOne({
        follower: username,
        following: followeeusername
    })

    if(isAlreadyFollowed){

        if(isAlreadyFollowed.status === "accepted"){
            return res.status(409).json({
                message : "You are already following this person"
            })
        }

        if(isAlreadyFollowed.status === "pending"){
            return res.status(409).json({
                message : "Follow request already sent"
            })
        }

        if(isAlreadyFollowed.status === "rejected"){
            isAlreadyFollowed.status = "pending"
            await isAlreadyFollowed.save()

            return res.status(200).json({
                message : "Follow request sent again",
                followRecord: isAlreadyFollowed
            })
        }
    }

    const followRecord = await followModel.create({
        follower:username,
        following:followeeusername,
        status:"pending"
    })

    return res.status(201).json({
        message:`Follow request sent to ${followeeusername}`,
        followRecord
    })
}

async function unfollowController(req,res){
    const username = req.user.username
    const followeeusername = req.params.username

    const isFolloweeExist = await userModel.findOne({username:followeeusername})

    if(!isFolloweeExist){
        return res.status(404).json({
            message:"User you have search doesn't exist"
        })
    }

    if(followeeusername===username){
        return res.status(409).json({
            message:"You can't unfollow your own id"
        })
    } 

    const isAlreadyFollwed = await followModel.findOne({
        follower: username,
        following: followeeusername,
        status:"accepted"
    })

    if(!isAlreadyFollwed){
        return res.status(409).json({
            message:`You are not following ${followeeusername}.`
        })
    }

    await followModel.findByIdAndDelete(isAlreadyFollwed.id)

    return res.status(200).json({
        message : `You have unfollowed ${followeeusername}`
    })
}

async function acceptFollowRequestController(req,res){
    const username = req.user.username
    const followerUsername = req.params.username
    console.log("Logged in user:", username)
    console.log("URL username:", followerUsername)

    const isFollowRequestExist = await followModel.findOne({
        follower: followerUsername,
        following: username,
        status: "pending"
    })

    if(!isFollowRequestExist){
        return res.status(404).json({
            message: "Pending follow request not found"
        })
    }

    isFollowRequestExist.status = "accepted"
    await isFollowRequestExist.save()

    console.log("Database record:", await followModel.findOne({
        follower: followerUsername,
        following: username
    }))

    return res.status(200).json({
        message: `You accepted ${followerUsername}'s follow request`,
        followRequest: isFollowRequestExist
    })
}


async function rejectFollowRequestController(req,res){
    const username = req.user.username
    const followerUsername = req.params.username

    const isFollowRequestExist = await followModel.findOne({
        follower: followerUsername,
        following: username,
        status: "pending"
    })

    if(!isFollowRequestExist){
        return res.status(404).json({
            message: "Pending follow request not found"
        })
    }

    isFollowRequestExist.status = "rejected"
    await isFollowRequestExist.save()

    return res.status(200).json({
        message: `You rejected ${followerUsername}'s follow request`,
        followRequest: isFollowRequestExist
    })
}


module.exports = {
    followController,
    unfollowController,
    acceptFollowRequestController,
    rejectFollowRequestController
}
