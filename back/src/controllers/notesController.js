import Note from "../models/Note.js";

export async function getAllNotes(_,res) {
    try {
        const notes = await Note.find().sort({createdAt: -1}) // newest first
        res.status(200).json(notes)
    } catch (error) {
        console.error("getAllNotes error: ",error)
        res.status(500).json({message:"server internal error"})
    }
}

export async function getNoteById(req,res){
    try {
        const{title,content} = req.body
        const note = await Note.findById(req.params.id)
        if(!note) return res.status(404).json({message:"Note not found"})
        res.status(200).json(note)
    } catch (error) {
        console.error("getNoteById error: ",error)
        res.status(500).json({message:"server internal error"})
    }
}

export async function createNote(req,res){
    try {
        const{title,content} = req.body
        const newNote = new Note({title:title,content:content})
        await newNote.save()
        res.status(201).json({message:"note created successfully"});
    } catch (error) {
       console.error("createNotes error: ",error)
        res.status(500).json({message:"server internal error"})
    }
    
}

export async function updateNote(req,res) {
    try {
        const{title,content} = req.body
        const updated = await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true})
        if(!updated) return res.status(404).json({message:"Note not found"})
        res.status(200).json({message:"you just updated a note"})
    } catch (error) {
        console.error("updateNote error: ",error)
        res.status(500).json({message:"server internal error"})
    }
}

export async function deleteNote(req,res){
    try {
        const{title,content} = req.body
        const deleted = await Note.findByIdAndDelete(req.params.id,{title,content})
        if(!deleted) return res.status(404).json({message:"Note not found"})
        res.status(200).json({message:"you just deleted a note"});       
    } catch (error) {
        console.error("deleteNote error: ",error)
        res.status(500).json({message:"server internal error"})
    } 
}