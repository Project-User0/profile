import React, { useEffect, useState } from 'react';
import logo from '../attachments/rotate.png'

function About() {
    const [rotation, setRotation] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            // Rotate based on scroll position
            setRotation(window.scrollY % 360);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section
            id="about"
            className="h-min-screen bg-transparent text-gray-900 py-10 md:py-42 mb-0 md:mb-24 px-4 md:px-10 flex flex-col md:flex-row items-center justify-center gap-8 fontx relative"
        >

            <div className="w-full md:w-8/17 flex justify-center h-full md:justify-end relative">
                <img
                    src={logo}
                    className="h-24 rounded-full absolute top-0 -right-12 -translate-x-1/2 z-10"
                    style={{ transform: `rotate(${rotation}deg)` }}
                />

                <div className="relative group w-82 md:w-62 lg:w-86 h-68 rounded-[8px] shadow-lg overflow-hidden">
                    <img
                        src="https://t4.ftcdn.net/jpg/11/45/90/55/360_F_1145905518_9obQ7vewnMW6erSyJxGt8K3e0VGABR6E.jpg"
                        alt="About Me"
                        className="w-full h-full object-cover rounded-[8px] opacity-90"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[8px]"></div>
                </div>

            </div>

            <div className="w-full md:w-9/17 md:text-left relative space-y-2 md:space-y-0">
                <p className="text-blue-600 pt-2">ABOUT ME</p>
                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                    A Passionate <br /> Software Developer
                </h2>
                <p className="md:w-2/3 text-left text-justify text-gray-800 mb-6 text-sm md:text-base leading-relaxed max-w-2xl md:mx-0">
                    I’m Gaurav Karki, a Full-Stack Developer with skills in React.js, Node.js, Next.js and modern web technologies. I build scalable applications ranging from e-commerce platforms and auction systems to streaming sites and productivity tools. Skilled in frontend architecture, backend development and database design, I deliver solutions that are intuitive, responsive and production-ready.                </p>
            </div>
        </section>
    );
}

export default About;
