import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate()
  const handleLogout = () =>{
    localStorage.removeItem("token")
    navigate("/")
  }

  return (
    <div>
      <header className="bg-[#312624] text-white flex justify-around items-center h-15">
        <h1 className="text-green-400 text-[24px] font-bold">NotesApp</h1>
        <div className="flex gap-20">
          <Link
            className="bg-green-400 text-black font-semibold p-2 px-3 rounded-[20px]"
            to={"/add-note"}
          >
            + Add Note
          </Link>

          <button 
          onClick={ handleLogout}
           className="bg-red-400 text-black font-semibold p-2 px-3 rounded-[20px]">Logout</button>
        </div>
      </header>
    </div>
  );
}

export default Header;
