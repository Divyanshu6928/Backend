const postModel = require("../models/post.model")
const ImageKit = require('@imagekit/nodejs')
const { toFile } = require('@imagekit/nodejs')
const jwt = require('jsonwebtoken')
const likeModel = require("../models/like.model")

const imageKit = new ImageKit({
    privateKey : process.env.IMAGEKIT_KEY
})


async function createPostContoller(req, res) {

        const file = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer)),
            fileName: 'test',
            folder: 'insta-clone'
        });

        const post = await postModel.create({
            caption: req.body.caption,
            imgUrl: file.url,
            user: req.user.id
        });

        return res.status(201).json({
            message: "Post created successfully",
            post
        });
} 
        
async function getPostController(req, res) {
    

    const post = await postModel.find({
        user: req.user.id
    })

    res.status(200).json({
        message : "Post fetched successfully",
        post
    })
}

async function getPostDetailsController(req, res) {
    

    const userId = req.user.id
    const postId = req.params.postId;

    const post = await postModel.findById(postId);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const isValidUser = post.user.toString() === userId;

    if (!isValidUser) {
        return res.status(403).json({
            message: "Forbidden content"
        });
    }

    return res.status(200).json({
        message: "Post fetched successfully.",
        post
    });
}

async function likeController(req,res){
    const username = req.user.username
    const postId = req.params.postId
    // console.log(postId);
    
    const isPostExist = await postModel.findById(postId)

    if(!isPostExist){
        return res.status(404).json({
            message :  `Post with id : ${postId} is not found`
        })
    }

    const likeRecord = await likeModel.create({
        post:postId,
        likedBy:username
    })

    res.status(201).json({
        message : `Post with id ${postId} liked successfully..`,
        likeRecord
    })


}

async function getFeedController(req,res){
    const post = await postModel.find().sort({_id :-1}).populate("user","-password")

    res.status(200).json({
        message : "Post fetched successfully",
        post
    })
}

module.exports = {
    createPostContoller,
    getPostController,
    getPostDetailsController,
    likeController,
    getFeedController
}