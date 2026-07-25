import React from 'react';
import attach from '../attachments/gauravkarki_cv.pdf';
import me from '../attachments/me.jpg';
import { FaLinkedin, FaGithub } from "react-icons/fa";

function Hero() {
  return (
    <div id="home" className="w-full min-h-screen flex items-center justify-center bg-transparent px-4 py-8 sm:px-6 md:py-20 lg:py-24 xl:py-32">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-center w-full max-w-6xl gap-8 sm:gap-10 lg:gap-12">

        {/* Left Column - Text */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
          <h2 className="text-base sm:text-xl md:text-2xl lg:text-[34px] leading-snug font-medium">
            A Full Stack Developer
          </h2>
          <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-[56px] font-bold">
            MERN | Node.js | Next.js
          </h1>
          <p className="max-w-md text-xs sm:text-sm md:text-base">
            Hello, I am a skilled frontend and backend developer based in Drivertole, Rupandehi.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 text-gray-600">
            <a href="https://www.linkedin.com/in/gauravkarki0927" target="_blank" rel="noreferrer">
              <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6 hover:text-blue-700 transition-colors" />
            </a>
            <a href="https://github.com/gauravkarki0927" target="_blank" rel="noreferrer">
              <FaGithub className="w-5 h-5 sm:w-6 sm:h-6 hover:text-gray-950" />
            </a>
          </div>

          {/* Tech Stack */}
          <div className="w-full py-2">
            <div className="flex flex-wrap items-center font-bold gap-2 text-xs sm:text-sm md:text-base justify-center lg:justify-start">
              <span>Tech Stack</span>
              <span className="mx-1 sm:mx-2">|</span>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <img className="h-5 sm:h-6" src="https://cdn.iconscout.com/icon/free/png-256/free-html-5-1-1175208.png?f=webp" alt="HTML" />
                <img className="h-5 sm:h-6" src="https://static.vecteezy.com/system/resources/previews/066/386/006/non_2x/the-css-logo-icon-free-png.png" alt="CSS" />
                <img className="h-6 sm:h-7" src="https://static.vecteezy.com/system/resources/previews/027/127/463/non_2x/javascript-logo-javascript-icon-transparent-free-png.png" alt="JavaScript" />
                <img className="h-5 sm:h-6" src="https://miro.medium.com/v2/1*NJSv6DGoKTloI8d8im98zg.png" alt="React JS" />
                <img className="h-4 sm:h-5" src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/960px-Tailwind_CSS_Logo.svg.png" alt="Tailwind CSS" />
                <img className="h-7 sm:h-8" src="https://spreecommerce.org/wp-content/uploads/2024/11/next.js-ecommerce-storefront.png" alt="Next.js" />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <a download href={attach} className="w-full sm:w-auto">
              <button className="cursor-pointer w-full sm:w-auto px-5 py-3 bg-[#f8f9faf8] shadow-md font-medium text-black rounded hover:scale-105 hover:bg-[#f8f9fafd] transition-transform duration-300">
                Download CV
              </button>
            </a>
            <a href="mailto:gauravkarki0927@gmail.com" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-5 py-3 bg-gray-950 text-white font-medium rounded hover:scale-105 transition-transform duration-300">
                Email Me
              </button>
            </a>
          </div>
        </div>

        {/* Right Column - Profile Image */}
        <div className="flex flex-col items-center">
          <img
            src={me}
            alt="My Photo"
            className="h-32 w-32 sm:h-44 sm:w-44 md:h-52 md:w-52 lg:h-60 lg:w-60 xl:h-64 xl:w-64 object-cover rounded-full shadow-lg hover:scale-105 transition-transform duration-500"
          />
          <p className="text-base sm:text-lg md:text-xl font-semibold mt-3 flex items-center justify-center">
            Gaurav Karki 
            <img className="inline-block h-4 sm:h-5 mx-1" src="https://giwmscdnone.gov.np/static/grapejs/img/Nepal-flag.gif" alt="Nepal Flag" />
          </p>
          <p className="text-xs sm:text-sm border border-gray-200 px-2 py-1 rounded mt-1">Software Developer</p>
        </div>

      </div>
    </div>
  )
}

export default Hero;