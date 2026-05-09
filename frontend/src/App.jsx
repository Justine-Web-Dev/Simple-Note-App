import FormNotes from "./FormNotes"
import { api } from "../api/api"
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Notes from "./Notes"
import { useState } from "react"
import Login from "./Login"
import Register from "./Register"

function App() {
  const [editId,setEditId] = useState()

  const handleAddNote = async (title, content) =>{
    try {
      if(editId){
        const response = await api.put(`api/notes/${editId._id}`,{
          title,
          content
        })
        alert(response.data.message)
      }else{
         const response = await api.post('api/notes/',{
        title,
        content
      })
      alert(response.data.message)
      }
     
    } catch (error) {
      alert("Error to add note",error)
      console.log(error)
    }
  }

  const fetchNoteToEdit = async (id) => {
    try {
      const response = await api.get(`api/notes/${id}`)
      setEditId(response.data)
    } catch (error) {
      console.log(error)
    }
  }
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/notes" element={<Notes fetchNoteToEdit={fetchNoteToEdit} />}/>
        <Route path="/add-note" element={<FormNotes addNote={handleAddNote} editId={editId}/>}/>
        <Route path="/register-user" element={<Register />}/>
      </Routes>
    </Router>
      
    
  )
}

export default App