import React, { useState, useContext } from 'react';
import { myContext } from '../context.jsx';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  
  const { user, setUser, productData, setProductdata } = useContext(myContext);

  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");
  const [editingProduct, setEditingProduct] = useState(null); 

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) {
      alert("Please enter a name and price!");
      return;
    }

    if (editingProduct) {
      const updatedProducts = productData.map((p) => {
        if (p.id === editingProduct.id || p.title === editingProduct.title) {
          return { ...p, title: newTitle, price: Number(newPrice), image: newImage };
        }
        return p;
      });
      setProductdata(updatedProducts);
      setEditingProduct(null); 
    } else {
      const newWatch = {
        id: Date.now(),
        title: newTitle,
        price: Number(newPrice),
        image: newImage || "https://via.placeholder.com/100"
      };
      setProductdata([...productData, newWatch]);
    }
    
    setNewTitle("");
    setNewPrice("");
    setNewImage("");
  };

  const handleEditClick = (product) => {
    setEditingProduct(product); 
    setNewTitle(product.title || product.name || "");
    setNewPrice(product.price || "");
    setNewImage(product.image || "");
  };

  const handleDeleteProduct = (idKey) => {
    const updatedList = productData.filter(p => p.id !== idKey && p.title !== idKey);
    setProductdata(updatedList);
    
    if (editingProduct && (editingProduct.id === idKey || editingProduct.title === idKey)) {
      setEditingProduct(null);
      setNewTitle("");
      setNewPrice("");
      setNewImage("");
    }
  };

  const handleDeleteUser = (emailKey) => {
    const updatedUsers = user.filter(u => u.email !== emailKey);
    setUser(updatedUsers);
  };

  const handleToggleBlock = (emailKey) => {
    const updatedUsers = user.map(u => {
      if (u.email === emailKey) {
        return { ...u, blocked: !u.blocked }; 
      }
      return u;
    });
    setUser(updatedUsers);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div className="p-5 font-sans bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center border-b-2 border-gray-200 pb-2.5">
        <h1 className="text-3xl font-bold text-gray-800 m-0">Admin Dashboard</h1>
        <button 
          onClick={handleLogout} 
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white border-none rounded cursor-pointer transition-colors duration-200"
        >
          Logout
        </button>
      </div>

    
      <div className="flex flex-col sm:flex-row gap-5 my-5">
        <div className="bg-white p-5 rounded-lg border border-gray-200 flex-1 text-center shadow-sm">
          <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Products</h3>
          <p className="text-2xl font-bold m-0 mt-1 text-gray-800">{productData.length} Items</p>
        </div>
        <div className="bg-white p-5 rounded-lg border border-gray-200 flex-1 text-center shadow-sm">
          <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Registered Users</h3>
          <p className="text-2xl font-bold m-0 mt-1 text-gray-800">{user.length} Accounts</p>
        </div>
      </div>

    
      <div className="flex flex-col lg:flex-row gap-5">
        <div className="bg-white p-5 rounded-lg border border-gray-200 flex-1 min-w-[300px] shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-2.5 mb-4">Manage Products</h2>
          

          <form 
            onSubmit={handleSaveProduct} 
            className={`flex flex-col gap-2.5 mb-5 p-4 rounded-md border transition-colors duration-200 ${
              editingProduct ? 'bg-amber-50 border-amber-200' : 'bg-gray-100 border-transparent'}`}>
            <h4 className={`text-sm font-bold m-0 mb-1 ${editingProduct ? 'text-amber-600' : 'text-gray-700'}`}>
              {editingProduct ? `⚙️ Editing: ${editingProduct.title || editingProduct.name}` : '➕ Add New Watch'}</h4>
            
            <input 
              type="text" 
              placeholder="Watch Name" 
              value={newTitle} 
              onChange={e => setNewTitle(e.target.value)} 
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" 
            />
            <input 
              type="number" 
              placeholder="Price ($)" 
              value={newPrice} 
              onChange={e => setNewPrice(e.target.value)} 
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" 
            />
            <input 
              type="text" 
              placeholder="Image URL" 
              value={newImage} 
              onChange={e => setNewImage(e.target.value)} 
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" 
            />
            
            <div className="flex gap-2.5 mt-1">
              <button 
                type="submit" 
                className={`flex-1 p-2 text-white border-none rounded cursor-pointer font-bold transition-colors duration-200 ${
                  editingProduct ? 'bg-amber-500 hover:bg-amber-600' : 'bg-green-600 hover:bg-green-700'
                }`}>
                {editingProduct ? 'Update Details' : 'Add Product'}
              </button>
              {editingProduct && (
                <button 
                  type="button" 
                  onClick={() => { setEditingProduct(null); setNewTitle(""); setNewPrice(""); setNewImage(""); }} 
                  className="p-2 bg-gray-400 hover:bg-gray-500 text-white border-none rounded cursor-pointer transition-colors duration-200">
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

        
          <h4 className="text-sm font-semibold text-gray-600 mb-2">Current Inventory List:</h4>
          <ul className="list-none p-0 divide-y divide-gray-100">
            {productData.map((product) => (
              <li key={product.id || product.title} className="flex justify-between items-center py-3">
                <div className="text-gray-700">
                  <strong className="text-amber-700 font-medium">{product.title || product.name}</strong> - ${product.price}
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleEditClick(product)} 
                    className="background-none border-none color-transparent text-sky-600 hover:text-sky-800 font-bold cursor-pointer text-sm">
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteProduct(product.id || product.title)} 
                    className="background-none border-none color-transparent text-red-500 hover:text-red-700 font-bold cursor-pointer text-sm">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

      
        <div className="bg-white p-5 rounded-lg border border-gray-200 flex-1 min-w-[300px] shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-2.5 mb-4">Manage Users</h2>
          
          <ul className="list-none p-0 divide-y divide-gray-100">
            {user.map((u) => (
              <li key={u.email} className="py-3.5">
                <div className="mb-2 text-gray-700">
                  <strong className="text-gray-900 font-semibold">{u.name}</strong> <span className="text-gray-500 text-sm">({u.email})</span>
                  {u.blocked && <span className="text-red-500 ml-2.5 text-xs font-extrabold tracking-wide">[BLOCKED]</span>}
                </div>
                
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => handleToggleBlock(u.email)} 
                    className={`px-2 py-1 uppercase text-[11px] font-bold tracking-wider cursor-pointer text-white border-none rounded shadow-sm transition-colors duration-200 ${
                      u.blocked ? "bg-green-600 hover:bg-green-700" : "bg-amber-500 hover:bg-amber-600"}`}>
                    {u.blocked ? "Unblock" : "Block"}
                  </button>
                  <button 
                    onClick={() => handleDeleteUser(u.email)} 
                    className="px-2 py-1 uppercase text-[11px] font-bold tracking-wider cursor-pointer bg-red-500 hover:bg-red-600 text-white border-none rounded shadow-sm transition-colors duration-200">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}