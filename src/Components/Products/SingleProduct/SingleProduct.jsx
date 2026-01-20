import React, { useState } from 'react';
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";


const SingleProduct = ({ product, handleAddToFavorite }) => {

    const [isFavorite, setIsFavorite] = useState(false);


    return (
        <>
            <tr >
                <td>
                    <div className="flex items-center gap-3 ">
                        <div className="avatar">
                            <div className="mask mask-squircle h-12 w-12">
                                <img
                                    src={product.image}
                                />



                            </div>
                        </div>
                        <div>
                            <div className="font-semibold text-gray-600">{product.title}</div>
                        </div>
                    </div>
                </td>
                <td className='text-center'>
                    {product.currentBidPrice}
                    {/* <br /> */}
                </td>
                <td>{product.timeLeft}</td>
                <th>
                    <button  className='btn btn-ghost btn-xl' onClick={() => {
                        handleAddToFavorite(product, product.bidsCount);
                        setIsFavorite(true)
                    }}

                    >

                        {isFavorite ? <FaHeart className='text-red-700' /> : <FaRegHeart />} 
                        </button>
                </th>
            </tr>
        </>
    );
};

export default SingleProduct;