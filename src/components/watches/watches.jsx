import React, { useContext, useState, useMemo } from 'react'
import { myContext } from '../context.jsx'
import { Navbar } from '../navbar/navbar'
import { Link } from 'react-router-dom'

export const Watches = () => {
  const { productData, setProductdata, like, setLike, cart, setCart } = useContext(myContext)
  
  const [searchTerm, setSearchTerm] = useState("")
  const [sortOrder, setSortOrder] = useState("default")
  const [selectedBrand, setSelectedBrand] = useState("all") // 1. Added brand state
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [viewMode, setViewMode] = useState("grid") 

  function handleLike(product){
    if(like.includes(product)){
      setLike(like.filter(prd => prd !== product))
    } else {
      setLike([...like, product])
    }
  }

  function handleCart(product){
    if(cart.includes(product)){
      setCart(cart.filter(pro => pro !== product))
    } else {
      setCart([...cart, product])
    }
  }

  
  const uniqueBrands = useMemo(() => {
    const brands = productData
      .map(p => p.brand)
      .filter(brand => brand && brand.trim() !== "") 
    return ["all", ...new Set(brands)] 
  }, [productData])

  
  const processedProducts = useMemo(() => {
    let result = [...productData].filter((data) => {
      const watchName = data.title || data.name || ""
      const matchesSearch = watchName.toLowerCase().includes(searchTerm.toLowerCase())
      
      
      const matchesBrand = selectedBrand === "all" || (data.brand && data.brand.toLowerCase() === selectedBrand.toLowerCase())
      
      return matchesSearch && matchesBrand
    })

    if (sortOrder === 'low-to-high') {
      result.sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sortOrder === 'high-to-low') {
      result.sort((a, b) => Number(b.price) - Number(a.price))
    }

    return result
  }, [productData, searchTerm, sortOrder, selectedBrand]) 

  return (
    <div className='bg-black min-h-screen pb-28 relative'>
      <Navbar/>
      <div className='pt-28 px-6 max-w-6xl mx-auto text-center'>
        <h2 className='text-lg text-olive-400 tracking-wide uppercase font-extralight'>COLLECTION</h2>
        <h1 className='text-4xl text-olive-400 tracking-wide'>VINTAGE</h1>
        <p className='text-white mb-6'>Find your timepiece in the Vintage collection</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4 max-w-xl mx-auto">
          <input 
            type="text" 
            placeholder="Search our collection..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 bg-transparent text-white border border-olive-400/50 rounded-md focus:outline-none focus:border-olive-400 text-center transition"/>
          
          <div className="flex border border-olive-400/50 rounded-md overflow-hidden shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${viewMode === 'grid' ? 'bg-olive-400 text-black' : 'text-olive-400 bg-transparent hover:bg-olive-400/10'}`}>
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition border-l border-olive-400/50 ${viewMode === 'list' ? 'bg-olive-400 text-black' : 'text-olive-400 bg-transparent hover:bg-olive-400/10'}`}>
              List
            </button>
          </div>
        </div>

        <div className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-10 justify-items-center' 
            : 'flex flex-col gap-6 p-10 max-w-3xl mx-auto text-left'
        }>
          {processedProducts.length === 0 ? (
            <p className="text-olive-400/70 italic mt-6 col-span-full text-center w-full">No timepieces match your choices.</p>
          ) : (
            processedProducts.map((data) => (
              <div 
                key={data.id || data.title}
                className={
                  viewMode === 'grid'
                    ? 'flex flex-col items-center w-full max-w-xs'
                    : 'flex flex-col sm:flex-row items-center gap-6 bg-neutral-900/40 p-4 border border-olive-400/10 rounded-lg w-full'
                } >
            
                <img 
                  className={viewMode === 'grid' ? 'h-72 w-72 object-contain' : 'h-32 w-32 object-contain shrink-0'} 
                  src={data.image} 
                  alt={data.title || data.name} />
                
                <div className={viewMode === 'grid' ? 'text-center' : 'flex-1 w-full text-center sm:text-left'}>
                  {data.brand && <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-0.5">{data.brand}</span>}
                  <h2 className='text-olive-400 text-lg font-medium'>{data.title || data.name}</h2>
                  <h2 className='text-white pb-2'>$ {data.price}</h2>
                  
                  <div className={`mt-2 flex gap-3 ${viewMode === 'grid' ? 'justify-center' : 'justify-center sm:justify-start'}`}>
                    <button 
                      className='px-4 py-1.5 text-xs text-olive-400 rounded border border-olive-400 hover:bg-olive-300 hover:text-black transition cursor-pointer' 
                      onClick={() => handleLike(data)}>
                      {like.includes(data) ? "Unlike" : "Like"}
                    </button>
                    
                    <button 
                      className='px-4 py-1.5 text-xs text-olive-400 rounded border border-olive-400 hover:bg-olive-300 hover:text-black transition cursor-pointer' 
                      onClick={() => handleCart(data)}>
                      {cart.includes(data) ? "Added" : "Add to cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      
      <div className='fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 w-11/12 max-w-xs'>
        {isFilterOpen && (
          <div className="bg-neutral-900 border border-olive-400/40 rounded-xl shadow-2xl mb-3 overflow-hidden text-center backdrop-blur-sm max-h-[75vh] flex flex-col">
            
          
            <div className="p-2 border-b border-olive-400/20 text-xs font-semibold tracking-wider text-gray-400 uppercase bg-black/30">
              Sort By Price
            </div>
            <div className="flex flex-col">
              <button
                onClick={() => { setSortOrder('low-to-high'); setIsFilterOpen(false); }}
                className={`w-full py-3 text-sm transition hover:bg-olive-400/10 ${sortOrder === 'low-to-high' ? 'text-olive-400 font-bold bg-olive-400/5' : 'text-white'}`}>
                Price: Low to High
              </button>
              <button
                onClick={() => { setSortOrder('high-to-low'); setIsFilterOpen(false); }}
                className={`w-full py-3 text-sm transition hover:bg-olive-400/10 ${sortOrder === 'high-to-low' ? 'text-olive-400 font-bold bg-olive-400/5' : 'text-white'}`}>
                Price: High to Low
              </button>
            </div>

            
            <div className="p-2 border-t border-b border-olive-400/20 text-xs font-semibold tracking-wider text-gray-400 uppercase bg-black/30">
              Filter By Brand
            </div>
            <div className="overflow-y-auto max-h-48 divide-y divide-olive-400/10">
              {uniqueBrands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => { setSelectedBrand(brand); setIsFilterOpen(false); }}
                  className={`w-full py-3 text-sm capitalize transition hover:bg-olive-400/10 block text-center ${
                    selectedBrand === brand ? 'text-olive-400 font-bold bg-olive-400/5' : 'text-white'
                  }`}
                >
                  {brand === 'all' ? 'All Brands 🌐' : brand}
                </button>
              ))}
            </div>

          
            {(sortOrder !== 'default' || selectedBrand !== 'all') && (
              <button
                onClick={() => { setSortOrder('default'); setSelectedBrand('all'); setIsFilterOpen(false); }}
                className="w-full py-3 text-xs text-red-400 hover:bg-red-500/10 transition border-t border-olive-400/20 font-medium shrink-0"
              >
                Reset All Filters
              </button>
            )}
          </div>
        )}

        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="w-full bg-olive-400 text-black py-3 px-6 rounded-full shadow-lg flex items-center justify-center gap-2 hover:bg-olive-300 active:scale-95 transition-all duration-200 font-semibold uppercase tracking-wider text-xs border border-black/20 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          {sortOrder === 'default' && selectedBrand === 'all' 
            ? 'Filter & Sort' 
            : `Active Filters (${(sortOrder !== 'default' ? 1 : 0) + (selectedBrand !== 'all' ? 1 : 0)})`}
        </button>
      </div>
    </div>
  )
}