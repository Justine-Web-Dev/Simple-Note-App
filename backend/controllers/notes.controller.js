import Notes from "../models/Notes.model.js";

export const getNoteById = async (req, res) => {
  try {
    const note = await Notes.findOne({ _id: req.params.id, user: req.user.id });
    if (!note) {
      return res.status(404).json({ message: "Note not found or not authorized" });
    }
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: "Error to fetch note" });
    console.error("Error to fetch note", error);
  }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await Notes.find({ user: req.user.id });
    res.json(notes);
  } catch (error) {
    res.json({ message: "Error to fetch data" });
    console.error("Error to fetch data", error);
  }
};

export const createNotes = async (req, res) => {
  try {
    const {title,content} = req.body
    const newNote = await Notes.create({title,content, user: req.user.id})
    await newNote.save()

    res.json({ message: "Note added successfully" });
  } catch (error) {
    res.status(500).json({message:"Error to add data"})
    console.error("Error to fetch data", error);
  }
};

export const updateNote = async (req,res)=>{
  try {
    const {title,content} = req.body
    const updateNote = await Notes.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { title, content }
    )

    if (!updateNote) {
      return res.status(404).json({ message: "Note not found or not authorized" })
    }

    res.json({message: "Note update successfully"})
  } catch (error) {
    res.json({message:"Error to update data"})
    console.error("Error to update data", error);
  }
}

export const deleteNote = async (req,res)=>{
  try {
    const deletedNote = await Notes.findOneAndDelete({ _id: req.params.id, user: req.user.id })

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found or not authorized" })
    }

    res.json({message: "Note deleted successfully"})
  } catch (error) {
    res.json({message:"Error to delete data"})
    console.error("Error to delete data", error);
  }
}