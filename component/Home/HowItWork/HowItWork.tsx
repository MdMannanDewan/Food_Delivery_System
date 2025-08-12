import React from 'react';
import HowItWorkCart from './HowItWorkCart';

const HowItWork = () => {
    return (
        <div className='pt-16 pb-16'>
            <h1 className='text-xl sm:text-2xl text-center font-extrabold'>Lets see How its work</h1>
            <div data-aos="fade-right"  data-aos-anchor-placement="top-center" data-aos-delay="200" className='w-[80%] mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10  '>
                <HowItWorkCart num="01" image="/images/w1.png" title="Become a delivery man" description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, totam quis dignissimos assumenda sunt non '/>
                <HowItWorkCart num="01" image="/images/w2.png" title="Become a delivery partner" description=' autem illum? Quidem, sunt officiis numquam, ratione ab quaerat facere porro dicta libero repella'/>
                <HowItWorkCart num="01" image="/images/w3.png" title="try android/IOS App" description=' autem illum? Quidem, sunt officiis numquam, ratione ab quaerat facere porro '/>
                
            </div>
        </div>
    );
};

export default HowItWork;

