"use client"
import Hero from "./hero/Hero";
import Resturant from "./resturant/Resturant";
import Catagory from "../Home/Catagory/Catagory"
import HowItWork from "./HowItWork/HowItWork";
import About from "./About/About";
import Feature from "./Feature/Feature";
import MobileApp from "./MobileApp/MobileApp";
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import { useEffect } from "react";

const Home = () => {
    useEffect(()=>{
          const initAOS = async() => {
            await import("aos")
            AOS.init({
                duration:1000,
                easing:"ease",
                once:true,
                anchorPlacement:"top-bottom",

            });
          }
          initAOS()
    },[])
    return (
        <div className="overflow-hidden ">
            <Hero/>
            <Resturant/>
            <Catagory/>
            <HowItWork/>
            <About/>
            <Feature/>
            <MobileApp/>
        </div>
    );
};

export default Home;