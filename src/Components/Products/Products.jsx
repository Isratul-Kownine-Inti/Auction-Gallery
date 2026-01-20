import React, { useEffect, useState } from 'react';
import SingleProduct from './SingleProduct/SingleProduct';

const Products = ({ handleAddToFavorite }) => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('products.json')
            .then(res => res.json())
            .then(data => setProducts(data))
    }, []);

    console.log(products)
    return (
        <div className='w-[60%] '>
            <div className='ml-5'>
                <h1 className='text-2xl text-cyan-900 font-semibold'>Active Auctions</h1>
                <p className='font-semibold text-[#000000]'>Discover and bid on extraordinary items</p>
            </div>

            <div className="overflow-x-auto  bg-amber-50 rounded-xl p-5 mt-7">
                <table className="table text-xl">
                    {/* head */}
                    <thead className='text-xl'>
                        <tr>

                            <th>Items</th>
                            <th>Current Bid</th>
                            <th>Time Left</th>
                            <th>Bid Now</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            products.map(product => <SingleProduct product={product} handleAddToFavorite={handleAddToFavorite}></SingleProduct>)
                        }
                    </tbody>

                </table>
            </div>
        </div>

    );
};

export default Products;