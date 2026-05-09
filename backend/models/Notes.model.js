import mongoose from "mongoose";

const NotesSchema = new mongoose.Schema({
  title:{
    type: String,
    required: true
  },
  content:{
    type: String,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  }
}, {timestamps: true}) 

const Notes = mongoose.model("notes", NotesSchema)

export default Notes