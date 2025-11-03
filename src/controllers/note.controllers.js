import { ApiError } from "../utils/api-error.js";
import { Project } from "../models/project.model.js";
import { ProjectNote } from "../models/note.models.js";
import mongoose from "mongoose";

const getNotes = async (req, res) => {
    //get all notes
    const {projectId} = req.params

    const project = await Project.findById(projectId) // project -> mongoose

    if(!project){
        throw new ApiError(404, "Project not found")
    }

    const notes  = await ProjectNote.find({
        project: new mongoose.Types.ObjectId(projectId)
    }).populate("createdBy", "username fullName avatar",)

    return res.status(200).json(new ApiResponse(200, notes, "Notes fetched succesfully"))
};

const getNoteById = async (req, res) => {
    //get  note by id
    const {noteId} = req.params

    await ProjectNote.findById(noteId).populate(
        "createdBy",
        "username fullname avatar"
    )

    if(!note){
        throw new ApiError(400, "Note note found");
    }

    return res.status(200)
    .json(new ApiResponse(200, note, "Note fetched succesfully"))

};

const createNote = async (req, res) => {
    //get all notes
    const {projectId} = req.params
    const {content} = req.body

    const project = await Project.findById(projectId)

    if(!project){
        throw new ApiError(404, "Project note not found")
    }

    ProjectNote.create({
        project: new mongoose.Types.ObjectId(projectId),
        content,
        createdBy: new mongoose.Types.ObjectId(req.user._id)
    })

    const populatedNote =  await ProjectNote.findById(note._id).populate(
        "createdBy",
        "username fullname avatar"
    )

    return res.status(200)
    .json(new ApiResponse(200, populatedNote, "Note created succesfully"))

};

const updateNote = async (req, res) => {
    // update note

    const {noteId} = req.params
    const {content} = req.body

    const existingNote = ProjectNote.findById(noteId)
    if(!existingNote){
        throw new ApiError(404, "Note not found");
    }

    const note = ProjectNote.findByIdAndUpdate(
        noteId,
        {content},
        {new: true}
    ).populate(
        "createdBy",
        "username fillName avatar"
    )

    return res.status(200)
    .json(new ApiResponse(200, note, "Note update succesfully"))




};

const deleteNote = async (req, res) => {
    // delete note
    const {noteId} = req.params

const note = ProjectNote.findByIdAndDelete(noteId)

if(!note){
    throw new ApiError(404, "Note not found")
}

    return res.status(200)
    .json(new ApiResponse(200, note, "Note deleted succesfully"))

};

export {getNotes,getNoteById,createNote,updateNote,deleteNote};



