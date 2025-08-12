import React from 'react';
import ResturantCart from './ResturantCart';

const Resturant = () => {
    return (
        <div className='pt-16 pb-16'>
            {/* section heading */}
            <div className='text-xl sm:text-2xl text-center font-extrabold'>
                Available restaurant Nearby Area
            </div>
            <div  className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 mt-14'>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center">
                    <ResturantCart image="/images/r1.jpg" title="pizza hut delicious pizza" />
                </div>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="100">
                    <ResturantCart image="/images/r2.jpg" title="pizza hut delicious pizza" />
                </div>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="200">
                    <ResturantCart image="/images/r3.jpg" title="pizza hut delicious pizza" />
                </div>
                <div  data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="300">
                    <ResturantCart image="/images/r4.jpg" title="pizza hut delicious pizza" />
                </div>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="400">
                    <ResturantCart image="/images/r5.jpg" title="pizza hut delicious pizza" />
                </div>
            </div>
            <div className='mt-16 text-center '>
                <button className='px-9 py-2.5 sm:px-2.5 sm:py-3.5 cursor-pointer rounded-full font-bold text-base sm:text-lg bg-cyan-700 text-white hover:bg-cyan-950 transition-all duration-200 dark:bg-cyan-300  dark:hover:bg-cyan-200 dark:hover:text-cyan-950'>Discover more &rarr;</button>
            </div>
        </div>
    );
};

export default Resturant;
