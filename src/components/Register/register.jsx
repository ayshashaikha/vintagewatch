import { myContext } from "../context.jsx"
import { useContext, useState } from "react"
import { useNavigate,Link } from "react-router-dom"
import './register.css';




export default function Register() {
    const Navigate = useNavigate()

    const { user, setUser } = useContext(myContext)
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[pass,setPass]=useState("")
    const[cnfrmPass,setCnfrmpass]=useState("")


    function handleRegister() {
        if(!name || !email||!pass||!cnfrmPass){
                alert("All fields are required ")
                return
        }

        const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailRegex.test(email)){
            alert("Please enter a valid email address (e.g., name@example.com)")
            return

        }

        if(pass.length<6){
            alert("Password must be atleast 6 characters long")
            return
        }
    
        if (pass !== cnfrmPass) {
            alert("Passwords do not match")
            return 
        }  

        const userExists = user.find(u => u.email === email);
        if (userExists) {
            alert("An account with this email already exists!");
            return;
        }

        const userData = { name, email, pass }
        const updatedUsers = [...user, userData]

        setUser(updatedUsers)
        
        
        localStorage.setItem("allUsers", JSON.stringify(updatedUsers))

        setName("")
        setEmail("")
        setPass("")
        setCnfrmpass("")

            Navigate("/login")
    }
    
    


    return (
    <div className="main">
        <div className="p-4 gap-2 mt-3 mx-auto flex flex-col max-w-lg bg-black/48 text-white rounded-2xl w-full font-serif">
            <h2 className="text-center tracking-wider p-4 text-2xl text-white italic">Create an account</h2>
            <label htmlFor="name">Enter Your Name:</label>
            <input className="border-b" type="text" placeholder="Enter Your Name" value={name} onChange={(e) => setName(e.target.value)} /><br />
            <label htmlFor="email">Enter Your Email Id:</label>
            <input className="border-b" type="email" placeholder="Example:name@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} /><br />
            <label htmlFor="password">Enter Your Password:</label>
            <input className="border-b" type="password" placeholder="Enter at least 6 characters" value={pass} onChange={(e) => setPass(e.target.value)} /><br />
            <label htmlFor="cnfrmpassword">Confirm Password:</label>
            <input className="border-b" type="password" placeholder="Confirm Password" value={cnfrmPass} onChange={(e) => setCnfrmpass(e.target.value)} />
            <button className="text-lg border-x rounded-md border hover:text-black hover:bg-gray-100 hover:shadow-lg transition cursor-pointer font-serif" onClick={handleRegister}>Sign Up</button>
            <p className="text-center">Already have an account? Then <Link className="text-gray-50 underline " to={"/login"}>Login</Link> </p>
        </div>
        </div>
        
    )
}
    
