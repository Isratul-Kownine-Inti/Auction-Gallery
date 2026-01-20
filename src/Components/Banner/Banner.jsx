import React from 'react';

const Banner = () => {
    return (
        <div className='mt-1'>
            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage:
                        "url('./asset/Banner-min.jpg')",
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content justify-start text-left text-neutral-content">
                    <div className="max-w-2xl">
                        <h1 className="mb-5 text-5xl font-bold text-[#FFFFFF]">Bid on Unique Items from Around the World</h1>
                        <p className="mb-5 text-2xl text-[#FFFFFF]">
                          Discover rare collectibles, luxury goods, and vintage <br></br> treasures in our curated auctions
                        </p>
                        <button className="btn rounded-full">Explore Auctions</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;