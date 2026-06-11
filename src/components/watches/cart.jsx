import { useContext } from "react";
import { myContext } from "../context.jsx";
import { Navbar } from "../navbar/navbar";

export default function Cart() {
    const { cart, setCart } = useContext(myContext);

    function handleRemove(product) {
        if (window.confirm("Are you sure you want to remove this item?")) {
            setCart(cart.filter(item => item !== product));
        }
    }

    function increment(id) {
        setCart(cart.map((item) =>
            item.id === id
                ? { ...item, Qty: (item.Qty + 1) }
                : item
        ));
    }

    function decrement(id) {
        setCart(cart.map((item) =>
            item.id === id && (item.Qty > 1)
                ? { ...item, Qty: (item.Qty - 1) }
                : item
        ));
    }


    const totalValue = cart.reduce((total, value) => total + (value.price * value.Qty), 0);

    return (
        <div className="bg-black min-h-screen pb-24">
            <Navbar />
            <div className='pt-28 px-6 max-w-6xl mx-auto flex flex-row flex-wrap gap-8 justify-center items-start w-full'>
                {cart.length === 0 ? (
                    <p className="text-olive-400 italic mt-12 text-center w-full">Your Cart is empty</p>
                ) : (
                    cart.map((data) => (

                        <div key={data.id} className="flex flex-col items-center w-[220px] text-center bg-neutral-900/30 p-4 border border-olive-400/10 rounded-lg">
                            <img className='h-40 w-full object-contain mb-2' src={data.image} alt={data.title} />
                            <h2 className='text-olive-400 font-medium text-sm line-clamp-1'>{data.title}</h2>
                            <h5 className='text-white pb-2 text-sm'>$ {data.price * data.Qty}</h5>
                            <h4 className='text-gray-400 text-xs pb-3 line-clamp-2'>{data.description}</h4>


                            <div className="flex items-center gap-3 mb-4">
                                <button className="w-8 h-8 flex items-center justify-center text-sm text-olive-400 rounded border border-olive-400 hover:bg-olive-300 hover:text-black transition cursor-pointer" onClick={() => decrement(data.id)}>-</button>
                                <span className='text-white font-semibold text-sm'>Qty: {data.Qty}</span>
                                <button className="w-8 h-8 flex items-center justify-center text-sm text-olive-400 rounded border border-olive-400 hover:bg-olive-300 hover:text-black transition cursor-pointer" onClick={() => increment(data.id)}>+</button>
                            </div>

                            <button className="w-full mt-auto px-4 py-1.5 text-xs text-red-400 rounded border border-red-400/40 hover:bg-red-500/10 transition cursor-pointer" onClick={() => handleRemove(data)}>
                                Remove from cart
                            </button>
                        </div>
                    )
                    ))}
            </div>


            {cart.length > 0 && (
                <h3 className="text-center text-olive-400 text-xl font-semibold mt-10 tracking-wide">
                    Total Amount: $ {totalValue.toLocaleString()}/-
                </h3>
            )}
        </div>
    );
}