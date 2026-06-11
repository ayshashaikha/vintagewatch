import React,{ useEffect }from 'react'
import { Navbar } from '../navbar/navbar'
import { Link,useNavigate } from 'react-router-dom'
import './home.css'

export default function Home () {
  
  return (
    <div>
      <Navbar/>
      <div className="relative w-full h-[540px] overflow-hidden group">
  <img src="https://images.unsplash.com/photo-1556453007-ee036169934b?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt='vintage watch' className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700 ease-in-out" />

  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
  <div className="text-center text-white space-y-4 animate-fadeIn">
    <h1 className=" italic text-3xl md:text-5xl tracking-wide font-serif font-thin">Timeless Craftsmanship</h1>
    <p className=' italic text-lg md:text-2xl font-serif opacity-90'>Curated vintage watches from iconic era </p>
    <Link to={"/watches"}>
     <button className="mt-4 px-6 py-2 border border-white hover:bg-white hover:text-black transition duration-300">
              Explore Collection
      
            </button>
            </Link>
    </div>
  </div>
</div>

    <div className='py-24 px-6 text-center max-w-4xl mx-auto'>
      <h1 className='text-4xl font-serif text-olive-400 tracking-wide uppercase font-extralight'>Calatrava The Quintessential Round Watch</h1>
      <p className=' text-gray-400 text-xl tracking-wide font-light font-sans'> 
The Calatrava is recognized as the quintessential round wristwatch with pure lines and one of the emblematic symbols of the Patek Philippe style.</p>
      <button className='mx-7 px-10  text-olive-400  border-2 border-olive-400 rounded-full hover:bg-olive-300 hover:text-white '>CALATRAVA WATCHES</button>
    </div>
      
      <div className='max-w-5xl mx-auto px-6 pb-28 grid grid-cols-1 md:grid-cols-2 items-center gap-12'>
        <img src="https://img.chrono24.com/images/uhren/42956156-y4sqn57lidnxkwmej2rofqdr-ExtraLarge.jpg" alt='new' className='w-100 h-100 object-cover mr-8 mb-4 pl-5'/>
        <div className="text-left">
        <h2 className='text-3xl font-serif text-olive-400 tracking-wide uppercase font-extralight'>Vacheron Constantin Overseas</h2>
        <p className='text-gray-400 font-sans font-light leading-relaxed mb-4'>A sophisticated luxury sports watch offering exceptional finishing, comfort, and travel-ready versatility</p>
        <button className=' px-10  text-olive-400  border-2 border-olive-400 rounded-full hover:bg-olive-300 hover:text-white '>Know More</button>
        </div>
      </div>
      </div> 
  
  )
}
