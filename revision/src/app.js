const express = require('express')
const app = express()
app.use(express.json())
const noteModel = require('./models/note.model')

app.post('/notes',async (req,res)=>{
    const {title,description} = req.body

    const note = await noteModel.create({
        title:title,
        description:description
    })

    res.status(201).json({
        "msg": "note created",
        note
    })
    
})

app.get('/notes',async (req,res)=>{
    const notes = await noteModel.find()

    res.status(200).json({
        'msg' : 'all notes fetched successfully',
        notes
    })
})

app.delete('/notes/:id',async (req,res)=>{
    id = req.params.id
    const deletedNote = await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        "msg" : `note deleted successfully with id ${id}`,
        deletedNote
    })
})

app.patch('/notes/:id',async (req,res)=>{
    id = req.params.id
    const {description} = req.body
    const updatedNote = await noteModel.findByIdAndUpdate(id,{description})

    res.status(200).json({
        "msg" : `note updated successfully with id ${id}`,
        updatedNote
    })
})
module.exports = app