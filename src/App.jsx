
import { useState } from 'react'
import Register from './components/Register/register.jsx'
import{BrowserRouter,Routes,Route,Link} from "react-router-dom"
import Login from './components/Register/login.jsx'
import  Home from './components/home/home.jsx'
import { Navbar } from './components/navbar/navbar.jsx'
import { About } from './components/about/about.jsx'
import { watches } from './components/product.js'
import { Watches } from './components/watches/watches.jsx'
import Cart from './components/watches/cart.jsx'
import Wishlist from './components/watches/wishlist.jsx'
import ProtectedRoute from './components/protectedRoute.jsx'
import { Profile } from './components/userprofile/userprofile.jsx'
import Admin from './components/admin/admin.jsx'
import { AdminDashboard } from './components/admin/admindash.jsx'
import { myContext} from './components/context.jsx'
const App = () => {

const [user,setUser]=useState(()=>{
  const savedUsers=localStorage.getItem("allUsers")
  return savedUsers? JSON.parse(savedUsers):[]
})

const [productData,setProductdata]=useState(watches)
const[admin,setAdmin]=useState("")
const[adminPass,setAdminPass]=useState("")
const[like,setLike]=useState([])
const[cart,setCart]=useState([])
const[qty,setQty]=useState("")
const values={user,setUser,productData,setProductdata,like,setLike,cart,setCart,qty,setQty,admin,setAdmin,adminPass,setAdminPass}

  return (
    <div className='App'>
    <BrowserRouter>
    <myContext.Provider value={values}>
    <Routes>
   <Route path='/' element={<Register/>}/>
   <Route path='/login' element={<Login/>}/>
   

   <Route path='/home' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
   <Route path='/navbar' element={<Navbar/>}/>
   <Route path='/about' element={<About/>}/>
   <Route path='/watches' element={<ProtectedRoute><Watches/></ProtectedRoute>}/>
   <Route path='/cart' element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
   <Route path='/wishlist' element={<ProtectedRoute><Wishlist/></ProtectedRoute>}/>
   <Route path='/userprofile' element={<Profile/>}/>
   <Route path='/admin' element={<Admin/>}/>
   <Route path='/admindash' element={<AdminDashboard/>}/>

</Routes>
</myContext.Provider>
</BrowserRouter>
</div>
  )
}

export default App