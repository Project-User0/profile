import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef();
  const buttonRef = useRef(); 

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Track scroll for header background
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-100 ${scrolled || isOpen ? 'bg-white md:bg-[#ffffff98] backdrop-blur shadow' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-42">
        <div className="flex md:justify-center h-12 md:h-16 md:items-center justify-end">

          <div className="flex gap-8">
            <nav className="hidden md:flex space-x-4 text-[14px]">
              <a href="#home" className="text-gray-700 hover:text-gray-800">HOME</a>
              <a href="#about" className="text-gray-700 hover:text-gray-800">ABOUT</a>
              <a href="#projects" className="text-gray-700 hover:text-gray-800">PROJECTS</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-800">CONTACT</a>
            </nav>

            <div className="hidden md:flex space-x-3 text-gray-600">
              <a href="https://www.facebook.com/profile.php?id=61567253502546" target="_blank" rel="noreferrer">
                <FaFacebook className="w-4 h-4 hover:text-blue-500" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FaTwitter className="w-4 h-4 hover:text-blue-400" />
              </a>
              <a href="https://www.instagram.com/iamgauravkarki?igsh=MW4wYThuOHI1NTRmcg==" target="_blank" rel="noreferrer">
                <FaInstagram className="w-4 h-4 hover:text-pink-500" />
              </a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer">
                <FaWhatsapp className="w-4 h-4 hover:text-green-500 transition-colors" />
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center justify-end">
            <button
              ref={buttonRef}
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="w-4 h-4 md:w-6 md:h-6" /> : <Menu className="w-4 h-4 md:w-6 md:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div ref={menuRef} className="md:hidden bg-white md:bg-[#ffffff98] backdrop-blur shadow transition-all duration-100">
          <nav className="px-4 pt-2 pb-4 space-y-3 text-[12px]">
            <a href="#home" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600">HOME</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600">ABOUT</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600">PROJECTS</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600">CONTACT</a>

            <div className="flex space-x-4 pt-2 text-gray-600">
              <a href="https://www.facebook.com/profile.php?id=61567253502546" target="_blank" rel="noreferrer">
                <FaFacebook className="w-5 h-5 hover:text-blue-500" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FaTwitter className="w-5 h-5 hover:text-blue-400" />
              </a>
              <a href="https://www.instagram.com/iamgauravkarki?igsh=MW4wYThuOHI1NTRmcg==" target="_blank" rel="noreferrer">
                <FaInstagram className="w-5 h-5 hover:text-pink-500" />
              </a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer">
                <FaWhatsapp className="w-5 h-5 hover:text-green-500 transition-colors" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
