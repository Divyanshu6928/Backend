const postModel = require("../models/post.model")
const ImageKit = require('@imagekit/nodejs')
const { toFile } = require('@imagekit/nodejs')
const jwt = require('jsonwebtoken')

const imageKit = new ImageKit({
    privateKey : process.env.IMAGEKIT_KEY
})


async function createPostContoller(req, res) {
    try {
        const { caption } = req.body;

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Token not provided. Unauthorized access."
            });
        }

        let decoded;

        try {
            decoded = jwt.verify(
                token,
                process.env.JWT_SECRET_KEY
            );
        } catch (err) {
            return res.status(401).json({
                message: "Unauthorized access"
            });
        }

        const file = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer)),
            fileName: 'test',
            folder: 'insta-clone'
        });

        const post = await postModel.create({
            caption: caption,
            imgUrl: file.url,
            user: decoded.id
        });

        return res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: error.message
        });
    }
}

async function getPostController(req, res) {
    const token = req.cookies.token;
    if(!token){
        return res.json(401).json({
            message : "Unauthorized access"
        })
    }

    let decoded;
    try{
        decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
    }catch(err){
        return res.status(401).json({
            message : "Invalid password"
        })
    }

    const post = await postModel.find({
        user:decoded.id
    })

    res.status(200).json({
        message : "Post fetched successfully",
        post
    })
}


async function getPostDetailsController(req, res) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access"
        });
    }

    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET_KEY
    );

    const userId = decoded.id;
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


module.exports = {
    createPostContoller,
    getPostController,
    getPostDetailsController
}