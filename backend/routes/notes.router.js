import express from 'express'
import { getNotes,createNotes,updateNote, deleteNote, getNoteById } from '../controllers/notes.controller.js'
import authMiddleware from '../middleware/authMiddleware.js'

const router = express.Router()

router.get("/", authMiddleware, getNotes)
router.get("/:id", authMiddleware, getNoteById)
router.post("/", authMiddleware, createNotes)
router.put("/:id", authMiddleware, updateNote)
router.delete("/:id", authMiddleware, deleteNote)


export default router