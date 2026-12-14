const songModel = require('../models/song.model')
const id3 = require('node-id3')
const storageService = require('../services/storage.service')

async function uploadSongController(req,res){

    const songBuffer = req.file.buffer
    const {mood} = req.body;
    const tags = id3.read(songBuffer)
    // console.log(tags);

    const [songFile, posterFile] = await Promise.all([
        storageService.uploadFile({
            buffer: songBuffer,
            filename: tags.title + ".mp3",
            folder: "/backend/moodify/songs"
        }),

        storageService.uploadFile({
            buffer: tags.image.imageBuffer,
            filename: tags.title + ".jpeg",
            folder: "/backend/moodify/posters"
        })
    ])
     
    const song = await songModel.create({
        title:tags.title,
        songUrl:songFile.url,
        posterUrl:posterFile.url,
        mood:mood
    })

    return res.status(201).json({
        message: "song creates successfully",
        song
    })

}

async function getSongController(req,res){
    const {mood} = req.query;
    // console.log("mood",mood);
    

    const song = await songModel.find({mood})

    return res.status(200).json({
        message : "Song fetched successfully",
        song
    })
}

async function getAllSongController(req,res){
    const song = await songModel.find()
    return res.status(200).json({
        message: "All songs fetched successfully",
        song
    })
}

module.exports = {
    uploadSongController,
    getSongController,
    getAllSongController
}