'use client'

import Image from "next/image"
import { useEffect, useRef } from "react"

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const section01Ref = useRef<HTMLDivElement>(null)
  const section02Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    const elements = [headerRef.current, section01Ref.current, section02Ref.current]
    elements.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="mb-12 sm:mb-16 text-center lg:text-left opacity-0 translate-y-8 transition-all duration-1000 ease-out">
          <div className="text-sm sm:text-base lg:text-lg font-bold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: '#228be6' }}>
            ABOUT
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Who am I?
          </h2>
        </div>

        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {/* Section 01 - Text Left, Image Right */}
          <div ref={section01Ref} className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center opacity-0 translate-x-[-50px] transition-all duration-1000 ease-out delay-200">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start space-x-4 sm:space-x-6">
                <span className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold text-gray-200 leading-none">
                  01
                </span>
                <div className="pt-1 sm:pt-2">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                    First & Foremost — A Student!
                  </h3>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                    I am a student studying Chemical Engineering, driven by curiosity and a passion for solving real world problems. My studies challenge me daily, but they also fuel my growth and push me to improve. Every step I take is guided by a strong desire to build a better version of myself than I was yesterday.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
              <div className="relative image-container group cursor-pointer">
                <div 
                  className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-8 sm:p-10 relative overflow-hidden transition-all duration-500 group-hover:scale-110 group-hover:shadow-2xl"
                  style={{
                    background: 'radial-gradient(ellipse at center, rgba(147, 197, 253, 0.6) 0%, rgba(96, 165, 250, 0.4) 30%, rgba(59, 130, 246, 0.3) 70%, rgba(147, 197, 253, 0.2) 100%)',
                    boxShadow: 'inset 0 0 60px rgba(59, 130, 246, 0.1)'
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-white shadow-lg relative">
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-blue-500 bg-opacity-20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    <Image
                      src="/student-reads-textbook.png"
                      alt="Student reading textbook"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 02 - Image Left, Text Right */}
          <div ref={section02Ref} className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center opacity-0 translate-x-[50px] transition-all duration-1000 ease-out delay-400">
            <div className="flex justify-center lg:justify-start order-last lg:order-first">
              <div className="relative image-container group cursor-pointer">
                <div 
                  className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-8 sm:p-10 relative overflow-hidden transition-all duration-500 group-hover:scale-110 group-hover:shadow-2xl"
                  style={{
                    background: 'radial-gradient(ellipse at center, rgba(147, 197, 253, 0.6) 0%, rgba(96, 165, 250, 0.4) 30%, rgba(59, 130, 246, 0.3) 70%, rgba(147, 197, 253, 0.2) 100%)',
                    boxShadow: 'inset 0 0 60px rgba(59, 130, 246, 0.1)'
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-white shadow-lg relative">
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-blue-500 bg-opacity-20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    <Image
                      src="/Wilson ease.jpeg"
                      alt="Wilson developer photo"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6 order-first lg:order-last">
              <div className="flex items-start space-x-4 sm:space-x-6">
                <span className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold text-gray-200 leading-none">
                  02
                </span>
                <div className="pt-1 sm:pt-2">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                    A Front-end Developer
                  </h3>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                    I love to design and develop websites! I am focused on UI/UX, visual 
                    hierarchy, typography, and ultimately mobile responsiveness. 
                    Websites all have a personality that tell a story, and I take pride in 
                    helping you tell yours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
