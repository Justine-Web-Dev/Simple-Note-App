import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { api } from "../api/api";
import Header from "./component/Header";
import { useNavigate } from "react-router-dom";

import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";

function Notes({fetchNoteToEdit}) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
      return;
    }
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await api.get("api/notes/");
      setNotes(response.data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('token');
        navigate('/');
        alert("Session expired. Please login again.");
      } else {
        alert("Failed to fetch data");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await api.delete(`api/notes/${id}`);
      alert(response.data.message);
      fetchNotes();
    } catch (error) {
      console.log("Failed to delete note", error);
    }
  };

  const handleEdit = (id) =>{
    fetchNoteToEdit(id)
    navigate("/add-note")
  }

  return (
    <div className="h-screen bg-[#130E0D] ">
      <Header />
      <div className="flex justify-center items-center p-10">
        {loading && (
          <div className=" h-[50px] w-[50px] rounded-[50%] spin"></div>
        )}

        <div className="grid grid-cols-4 gap-5">
          {notes.map((note) => (
            <div
              key={note._id}
              className="bg-[#312624] w-[300px] h-[150px] border-t-4 border-green-400 rounded-[18px] p-4 text-white flex flex-col gap-2"
            >
              <h1 className="font-bold text-[18px]">{note.title}</h1>
              <p>{note.content}</p>
              <p className="text-[12px]">
                {new Date(note.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <div className="flex justify-end">
                <button className="cursor-pointer" onClick={() => handleEdit(note._id)}>
                  <FaRegEdit size={25} color="gray" />{" "}
                </button>
                <button
                  onClick={() => handleDelete(note._id)}
                  className="cursor-pointer"
                >
                  <MdDeleteOutline size={25} color="tomato" />{" "}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Notes;
