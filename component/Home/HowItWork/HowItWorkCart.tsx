import Image from 'next/image';
import React from 'react';
type props = {
    num:string;
    image:string;
    title:string;
    description:string
}

const HowItWorkCart = ({num, image, title, description}: props) => {
    return (
        <div>
            <div className='relative  '>
                <Image src={image} alt='img' width={200 } height={200} className='object-contain mx-auto'/> 
                <div className='absolute w-14 h-14 bg-pink-600 text-white text-xl flex font-bold items-center justify-center top-0 left-0 rounded-full'>{num}</div>
                <h1 className='mt-6 text-xl font-bold text-center'>{title}</h1>
                <p className='text-sm text-center sm:w-[80%] mx-auto text-gray-700 dark:text-gray-300 mt-3 font-medium'>{description}</p>
                <p className='mt-4 text-base font-bold text-blue-950 dark:text-blue-400 hover:text-blue-600 transition-all duration-150 text-center'>start earning ---</p>
            </div>
        </div>
    );
};

export default HowItWorkCart;