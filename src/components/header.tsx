'use client'

import { ExternalLink, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Detect when scrolled past hero section (approximately)
      const scrollThreshold = window.innerHeight * 0.8 // 80% of viewport height
      setIsScrolled(window.scrollY > scrollThreshold)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-lg' 
          : 'bg-[#e7f5ff] backdrop-blur-sm'
      }`}>
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Image
                src="/logo.png"
                alt="Wilson Ease Logo"
                width={150}
                height={40}
                className="h-8 sm:h-9 lg:h-10 w-auto"
                priority
              />
              <div className="font-bold text-xl sm:text-2xl lg:text-3xl text-black">Wilson<span className="text-[#228be6]">E</span>ase</div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8 xl:space-x-12 items-center">
              <a href="#about" className="text-gray-500 font-bold text-lg xl:text-xl hover:text-blue-400 transition-colors duration-200">About</a>
              <a href="#experience" className="text-gray-500 font-bold text-lg xl:text-xl hover:text-blue-400 transition-colors duration-200">Experience</a>
              <a href="#projects" className="text-gray-500 font-bold text-lg xl:text-xl hover:text-blue-400 transition-colors duration-200">Projects</a>
              <a href="#certification" className="text-gray-500 font-bold text-lg xl:text-xl hover:text-blue-400 transition-colors duration-200">Certification</a>
              <a href="#contact" className="text-gray-500 font-bold text-lg xl:text-xl hover:text-blue-400 transition-colors duration-200">Contact</a>
              <a href="https://docs.google.com/document/d/1ypN0vMJL1zNuqqCCIECygZwlXOnk-xrnJ1WF17Bw0Qo/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="bg-[#228be6] text-white font-bold text-sm lg:text-base xl:text-lg px-3 lg:px-5 py-1.5 lg:py-1 rounded-lg hover:bg-[#1a6bb8] transition-colors duration-200 flex items-center gap-2">
                Resume
                <ExternalLink size={16} className="lg:w-[18px] lg:h-[18px]" />
              </a>
            </nav>

            {/* Mobile & Tablet Hamburger Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Menu size={24} className="text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
            onClick={closeMobileMenu}
          ></div>
          <div className={`absolute top-16 sm:top-18 lg:top-20 right-0 w-72 sm:w-80 h-full transition-all duration-300 ${
            isScrolled 
              ? 'bg-white/95 backdrop-blur-md' 
              : 'bg-[#e7f5ff]/95 backdrop-blur-md'
          } shadow-xl`}>
            <nav className="flex flex-col p-4 sm:p-6 space-y-4 sm:space-y-6">
              <a 
                href="#about" 
                onClick={closeMobileMenu}
                className="text-gray-700 font-bold text-xl hover:text-blue-400 transition-colors duration-200 py-3 px-4 rounded-lg hover:bg-white/50"
              >
                About
              </a>
              <a 
                href="#experience" 
                onClick={closeMobileMenu}
                className="text-gray-700 font-bold text-xl hover:text-blue-400 transition-colors duration-200 py-3 px-4 rounded-lg hover:bg-white/50"
              >
                Experience
              </a>
              <a 
                href="#projects" 
                onClick={closeMobileMenu}
                className="text-gray-700 font-bold text-xl hover:text-blue-400 transition-colors duration-200 py-3 px-4 rounded-lg hover:bg-white/50"
              >
                Projects
              </a>
              <a 
                href="#certification" 
                onClick={closeMobileMenu}
                className="text-gray-700 font-bold text-xl hover:text-blue-400 transition-colors duration-200 py-3 px-4 rounded-lg hover:bg-white/50"
              >
                Certification
              </a>
              <a 
                href="#contact" 
                onClick={closeMobileMenu}
                className="text-gray-700 font-bold text-xl hover:text-blue-400 transition-colors duration-200 py-3 px-4 rounded-lg hover:bg-white/50"
              >
                Contact
              </a>
              <a 
                href="https://docs.google.com/document/d/1ypN0vMJL1zNuqqCCIECygZwlXOnk-xrnJ1WF17Bw0Qo/edit?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="bg-[#228be6] text-white font-bold text-xl px-6 py-3 rounded-lg hover:bg-[#1a6bb8] transition-colors duration-200 flex items-center justify-center gap-2 mt-4"
              >
                Resume
                <ExternalLink size={18} />
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}