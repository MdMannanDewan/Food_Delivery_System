import Image from "next/image";
import { FaApple, FaGooglePlay } from "react-icons/fa";


const MobileApp = () => {
    return (
        <div className="pt-16 pb-16 ">
          <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-center ">
           <Image data-aos="zoom-in-up" data-aos-delay="150" src="/images/app.png" alt="img" width={800} height={800} className="object-cover"/>
           <div >

           <h1 className="text-2xl font-bold sm:text-4xl leading-8 sm:leading-12">Connecting our user with IOS & Android apps . downdload from iTue & Play store</h1>
           <p className="mt-6 text-sm sm:text-base text-gray-800 leading-6 sm:leading-8 dark:text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam?</p>

           <div className='flex space-x-4 mt-6'>
                       <a data-aos="fade-left" data-aos-delay="150"
                         href='#'
                         className='flex items-center group border border-gray-400 px-4 py-4 rounded-md hover:bg-gray-950 transition-all duration-300'
                       >
                         <FaApple className='text-2xl mr-2 group-hover:text-white transition-all duration-300' />
                         <div>
                           <p className='text-sm group-hover:text-white transition-all duration-300'>Download on the</p>
                           <p className='text-sm font-semibold group-hover:text-white transition-all duration-300'>App Store</p>
                         </div>
                       </a>
                       {/* google play store button */}
                       <a data-aos="fade-right" data-aos-delay="150"
                         href='#'
                         className='flex items-center group border border-gray-400 px-4 py-4 rounded-md hover:bg-gray-950 transition-all duration-300'
                       >
                         <FaGooglePlay className='text-2xl mr-2 group-hover:text-white transition-all duration-300' />
                         <div>
                           <p className='text-sm group-hover:text-white transition-all duration-300'>Download on the</p>
                           <p className='text-sm font-semibold group-hover:text-white transition-all duration-300'>Google Store</p>
                         </div>
                       </a>
                     </div>
           </div>
          </div>
        </div>
    );
};

export default MobileApp;