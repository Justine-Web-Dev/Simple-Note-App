import { useState,useEffect } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

function FormNotes({addNote,editId}) {
  const [title,setTitle] = useState("")
  const [content,setContent] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e) =>{
    e.preventDefault()
    addNote(title,content)

    setTitle("")
    setContent("")
  }
  
  const handleBack = () =>{
    navigate(-1)
  }

  useEffect(() => {
    if(editId){
      setTitle(editId.title)
      setContent(editId.content)
    }
  },[editId])

  return (
    <div className="bg-[#130E0D] flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit}
      className="bg-[#312624] text-white flex flex-col w-[500px] p-4 m-auto gap-5 mt-15">
        <span onClick={handleBack} className="flex justify-start items-center cursor-pointer"><IoIosArrowRoundBack />Back to notes</span>
        <h2>Create New Note</h2>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col ">
            <label>Title</label>
            <input
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
              className="border px-5 h-10 rounded-[22px]"
              type="text"
              placeholder="Title"
            />
          </div>
          <div className="flex flex-col ">
            <label>Content</label>
            <textarea
            value={content}
            onChange={(e)=> setContent(e.target.value)}
              className="border h-20 rounded-[18px] px-3 py-2"
              placeholder="Content"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            className="mt-5 mb-4 p-2 cursor-pointer w-30 rounded-[20px] bg-green-400 text-white "
            type="submit"
          >
            Create Note
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormNotes;
