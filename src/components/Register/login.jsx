import { myContext } from "../context.jsx";
import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import './register.css';

export default function Login(){
    const nav=useNavigate()

    const{user}=useContext(myContext)

    const[email,setEmail]=useState("")
    const[pass,setPass]=useState("")

    function handleLogin(){
        if(!email|| !pass){
            alert("Please fill in all fields")
            return
        }


        const validUser=user.find((u)=>u.email===email && u.pass===pass)
        if(validUser){
            const loggedInUser={
                name:validUser.name,
                email:validUser.email,
                pass:validUser.pass
            }
            localStorage.setItem("currentUser",JSON.stringify(loggedInUser))

            setEmail("")
            setPass("")
            nav("/home")
        }else{
            alert("Invalid Email or Password.Please try again")
        }
    }
    return(
            <div className="main">
           <div className="p-5 gap-2 mt-4 mx-auto flex flex-col max-w-lg font-serif bg-black/48 text-white rounded-2xl w-full">
            <h2 className="text-center tracking-wider font-serif p-4 text-2xl italic text-white ">Login</h2>
            <label htmlFor="email">Enter Your Email Id:</label>
            <input className="border-b" type="text" placeholder="Enter Your Email Id" value={email} onChange={(e) => setEmail(e.target.value)} /><br />
            <label htmlFor="password">Enter Your Password:</label>
            <input className="border-b" type="password" placeholder="Enter Your Password" value={pass} onChange={(e) => setPass(e.target.value)} /><br />
            <button className="text-lg border-x rounded-md border hover:text-black hover:bg-gray-100 hover:shadow-lg transition cursor-pointer font-serif" onClick={handleLogin}>Login</button>
    
        </div>
        </div>
    )
}