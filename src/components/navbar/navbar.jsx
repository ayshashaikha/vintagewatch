import  { useState,useContext } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Profile } from "../userprofile/userprofile";
import { myContext } from "../context.jsx";


export const Navbar = () => {
    const navigate=useNavigate()
    const savedUser=localStorage.getItem("currentUser")
    const currentUser=savedUser? JSON.parse(savedUser):null
    const [showProfile, setShowProfile] = useState(false);
    const { user } = useContext(myContext);
    const isAdmin = user && user.isAdmin === true;

    function handleLogout(){
      localStorage.removeItem("currentUser")
      alert("You have been logged out successfully")
      navigate("/login")
    }

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50">
      <div className="flex items-center justify-between px-8 py-4 
        rounded-2xl backdrop-blur-md bg-black/60 border border-white/20 
        shadow-[0_8px_32px_rgba(0,0,0,0.25)] text-white">

    
        <Link to={"/admin"} className="tracking-[0.2em] font-light">VINTAGE
       
        </Link>

        <ul className="hidden md:flex items-center gap-10 text-sm tracking-wide">

          <li className="text-white/80  hover:text-white cursor-pointer transition duration-300">
           <Link to={"/home"}>Home</Link> 
          </li>

          <li 
            className=" cursor-pointer text-white/80 hover:text-white transition duration-300">
            <Link to={"/watches"}>Collection</Link>
          </li>

          <li className="text-white/80  hover:text-white cursor-pointer transition duration-300">
            <Link to={"/about"}>About</Link>
          </li>

          <li className="text-white/80  hover:text-white cursor-pointer transition duration-300">
          <Link to={"/cart"} > My Cart</Link>
          </li>

          <li className="text-white/80  hover:text-white cursor-pointer transition duration-300">
          <Link to={"/wishlist"}> Wishlist </Link>
          </li>

        </ul>


        <button onClick={handleLogout} className="px-5 py-2 rounded-full border border-white/30 
          hover:bg-white hover:text-black transition duration-300">
          <Link to={"/login"}>LOGOUT</Link>
        </button>

         <button onClick={()=>setShowProfile(!showProfile)} className="px-5 py-2 rounded-full border border-white/30 
          hover:bg-white hover:text-black transition duration-300">
          {showProfile? 'Close Profile':'USER'}
        </button>
        {showProfile && (
          <div>
            <Profile/>
          </div>
        )}

      </div>
    </nav>
  );
};