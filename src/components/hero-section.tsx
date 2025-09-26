'use client'

import { ArrowDown } from "lucide-react"
import HeroInteractionBox from "./HeroInteractionBox"

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="bg-[#e7f5ff] min-h-screen flex items-center py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 sm:mb-8 text-balance leading-tight">People work better together</h1>
            <p className="text-gray-800 text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              The best way to <span className="font-bold">get things done</span> is with a reliable team you can count on, and I would be delighted to be <span className="font-bold">part of yours</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={scrollToContact}
                className="bg-[#228be6] hover:bg-[#1a6bb8] text-white px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
              >
                Contact Me
              </button>
              <button
                onClick={scrollToAbout}
                className="bg-white text-black hover:bg-gray-100 px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Learn More
                <ArrowDown size={18} />
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end order-first lg:order-last">
            <HeroInteractionBox />
          </div>
        </div>
      </div>
    </section>
  )
}
