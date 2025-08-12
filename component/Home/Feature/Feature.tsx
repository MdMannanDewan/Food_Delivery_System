import React from 'react';
import FeatureCart from './FeatureCart';

const Feature = () => {
    return (
        <div className='pt-16 pb-16 '>
            <h1 className='text-xl sm:text-2xl text-center font-extrabold'>Meet our quality feature</h1>
            <div className='w-[80%] mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="100">
                    <FeatureCart icon="/images/f1.svg" title="analitict buildings" description=' Lorem ipsum dolor sit, amet consectetur adipisicing elit.'/>
                </div>
               
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="200">
                    <FeatureCart icon="/images/f2.svg" title="wide coverage map"  description=' Lorem ipsum dolor sit, amet consectetur adipisicing elit.'/>
                </div>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="300">
                    <FeatureCart icon="/images/f3.svg" title="Artificial inteligents"  description=' Lorem ipsum dolor sit, amet consectetur adipisicing elit.'/>
                </div>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="400">
                    <FeatureCart icon="/images/f4.svg" title="Trusted and secure"  description=' Lorem ipsum dolor sit, amet consectetur adipisicing elit.'/>
                </div>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="500">
                    <FeatureCart icon="/images/f5.svg" title="mobile app"  description=' Lorem ipsum dolor sit, amet consectetur adipisicing elit.'/>
                </div>
                <div data-aos="fade-up"  data-aos-anchor-placement="top-center" data-aos-delay="600">
                    <FeatureCart icon="/images/f6.svg" title="largest peaople"  description=' Lorem ipsum dolor sit, amet consectetur adipisicing elit.'/>
                </div>
            </div>
        </div>
    );
};

export default Feature;