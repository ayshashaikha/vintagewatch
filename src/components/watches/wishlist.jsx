import { useContext } from "react";
import { myContext } from "../context.jsx";
import { Navbar } from "../navbar/navbar";


export default function Wishlist(){
    const {like,setLike}=useContext(myContext)

    function handleRemove(product){
        if(window.confirm("Are you sure you want to remove this item?")){
            setLike(like.filter(item=>item!==product))
        }
    }

    return(
        <div className="bg-black min-h-screen pb-20">
      <Navbar/>
        <div className='pt-28 px-6 max-w-6xl mx-auto flex flex-row flex-wrap gap-8 justify-center items-start w-full'>
            {like.length===0 ? (<p className="text-olive-400 italic mt-12 text-center w-full">Your Wishlist is empty</p>
            ):(
                like.map((data)=>(
                    <div key={data.id || data.title} className="flex flex-col items-center w-[220px] text-center">
                       <img className=" h-40 w-full object-contain mb-3" src={data.image}/>
                       <h2 className="text-olive-400 font-medium text-sm line-clamp-1">{data.title}</h2>
                        <h5 className="text-white pb-2">$ {data.price}</h5>
                        <h4 className="text-white pb-2">{data.description}</h4>
                        <button className="px-4 py-1.5 text-xs text-olive-400 rounded border border-olive-400 hover:bg-olive-300 hover:text-black transition cursor-pointer" onClick={()=>handleRemove(data)}>Remove</button>
                        
                    </div>

                ))
            )}
        </div>
        </div>
        
    )
}