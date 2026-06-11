import { useContext } from "react";
import { myContext } from "../context.jsx";
import { useNavigate } from "react-router-dom";

export default function Admin(){
    const nav=useNavigate()

    const {admin,setAdmin,adminPass,setAdminPass}=useContext(myContext)

    function handleAdmin(){
        if(admin=="admin@gmail.com" && adminPass=="admin123"){
            nav("/admindash")
        }else{
            alert("Invalid")
        }
    }
    return(
        <div className="bg-black min-h-screen">
        <div className="p-5 gap-2 mt-4 mx-auto flex flex-col max-w-lg font-serif text-white rounded-2xl w-full">
            <h2 className="text-olive-400 text-3xl pt-5 text-center font-serif">Admin Page</h2>
            <div className="text-white text-center placeholder:text-2xl pt-5">
            <input type="email" placeholder="enter email" onChange={(e)=>setAdmin(e.target.value)}/><br/>
            <input type="password" placeholder="enter password" onChange={(e)=>setAdminPass(e.target.value)}/>
            </div>
            <button className="text-lg rounded-md border hover:text-black hover:bg-gray-100 hover:shadow-lg transition cursor-pointer font-serif" onClick={handleAdmin}>Submit</button>
        </div>
        </div>
    )
}