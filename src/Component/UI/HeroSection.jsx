import { NavLink } from "react-router";

import Herobg from "../../assets/images/contact-content-bg.jpg"
import HeroRight from "../../assets/images/hero-right.png"

function HeroSection() {
    return (
        <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 h-screen text-white overflow-hidden">
          <div className="absolute inset-0">
            <img src={Herobg} alt="Background Image" className="object-cover object-center w-full h-full" />
            <div className="absolute inset-0 bg-black opacity-50"></div>
          </div>
          <div className="flex flex-row gap-5 justify-center items-center h-full">
          <div className="relative z-10 flex-1/2 flex flex-col justify-center items-center h-full text-center">
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">"More than just an event, it's a memory in the making</h1>
            <p className="text-lg text-gray-300 mb-8">Your vision, our expertise. Seamless events, perfectly planned.</p>
            <NavLink to="/createevent" className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 py-2 px-6 rounded-full text-lg font-semibold transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg">Get Started</NavLink>
          </div>
          <div className="hidden sm:block relative z-10 flex-1/2 right-4 h-full">
            <img src={HeroRight} alt="Right Image" className=" object-cover object-center w-full h-full" />
        
          </div>
        </div>
        </div>
    );
}

export default HeroSection;