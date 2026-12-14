const express = require('express')
const songRoute = express.Router()
const upload = require('../middlewares/upload.middleware')
// const songController = require('../controllers/song.controller').default
const songController = require('../controllers/song.controller')

songRoute.post('/',upload.single('song'),songController.uploadSongController)

songRoute.get('/',songController.getSongController)

songRoute.get('/all-song',songController.getAllSongController)

module.exports = songRoute