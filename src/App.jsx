
import './App.css'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import Products from './Components/Products/Products'
import { FaRegHeart } from "react-icons/fa";
import { Toaster, toast } from 'react-hot-toast';
import { useState } from 'react';
import Footer from './Components/Footer/Footer';



function App() {

  const [cart, setCart] = useState([]);
  const [bidCount, setBidCount] = useState(0)

  const handleAddToFavorite = (item, bid) => {

    toast.success('Added to favorites ❤️');

    const newCart = [...cart, item]

    const isExist = cart.find(product => product.id === item.id);
    if (!isExist) {
      setCart(newCart);

    }
    else {
      alert("Items already Added!");
    }

    const totalBidsCount = bidCount + bid;
    setBidCount(totalBidsCount);
  }
  console.log(cart)

  const handleRemoveButton = (id) => {
    const removedItem = cart.find(item=>item.id ==id)
    const remainedProduct = cart.filter(item => item.id != id)
    setCart(remainedProduct)

    if(removedItem)
    {
      setBidCount(bidCount-removedItem.bidsCount)
    }
  }


  return (
    <>

      <Navbar></Navbar>
      <Banner></Banner>

      {/* <SingleProduct></SingleProduct> */}

      <div className='flex justify-around m-20'>
        <Products handleAddToFavorite={handleAddToFavorite}></Products>

        <div className="product-cart bg-amber-50 rounded-xl p-5">
          <Toaster position="top-right" reverseOrder={false} />

          <div className="flex gap-2">
            <span className='mt-2 text-xl text-cyan-900'> <FaRegHeart /></span>
            <h1 className='text-2xl text-cyan-900 font-semibold mb-5'>Favorite Items</h1>


          </div>
          {
            cart.length == 0 && (
              <p>No favorites item yet!</p>

            )
          }
          <div>
            {
              cart.map(cartItem => <div className="flex items-center justify-between mb-4 border-2 border-gray-500   rounded-xl">
                <div className="flex items-center gap-4">
                  <img
                    src={cartItem.image}
                    className="w-14 h-14 rounded-lg object-cover m-2"
                  />

                  <div>
                    <h3 className="font-medium text-sm">
                      {cartItem.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Bids Count : {cartItem.bidsCount}
                    </p>
                  </div>
                </div>

                <button onClick={() => handleRemoveButton(cartItem.id)} className="btn btn-ghost btn-sm text-gray-400">
                  ✕
                </button>
              </div>)
            }
          </div>
          <hr className='mt-2' />
          <h3 className='mt-2'>Total bids Amount : ${bidCount} </h3>
        </div>

      </div>

<Footer></Footer>


    </>
  )
}

export default App
