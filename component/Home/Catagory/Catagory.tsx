import React from 'react';

const catagories = [
    {name: "pizza"},
    {name: "breakfast"},
    {name: "japanige"},
    {name: "bangladeshi"},
    {name: "american"},
    {name: "pakistani"},
    {name: "afganistani"},
    {name: "break"},
    {name: "salad"},
    {name: "biriani"},
    {name:"indian"},
    {name: "chinige"},
    {name: "hongkong"},
    {name: "lebanoni"},
]

const catagory = () => {
    return (
        <div className='pt-16 pb-16 '>
            <h1 className='text-xl sm:text-2xl text-center font-extrabold '>Popular catagory by food</h1>
            <div className='w-[80%] mx-auto mt-10'>
                <div  className='flex flex-wrap gap-4 justify-center'>
                    {
                        catagories.map((catagory, i) => <span data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay={i * 100} className='px-6 py-3 rounded-full cursor-pointer hover:bg-emerald-600 hover:text-white transition-all duration-300 bg-gray-100 dark:bg-gray-800 dark:text-white text-gray-900 font-semibold text-lg ' key={i}>{catagory.name}</span>)
                    }
                </div>
            </div>
        </div>
    );
};

export default catagory;