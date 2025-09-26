'use client'

import { useEffect, useRef } from "react"
import Image from "next/image"

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)

  const scrollToHero = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openKreaAI = () => {
    window.open('https://krea-ai-mu.vercel.app/', '_blank')
  }

  const openMovieBox = () => {
    window.open('https://movie-box-application.vercel.app/', '_blank')
  }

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

    const elements = [headerRef.current, projectsRef.current]
    elements.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: "WilsonEase",
      description: "Let's start here! This portfolio, and all of my projects here, are built with, Next.js, React and Tailwiind CSS. This website is designed from scratch to reinforce foundational knowledge!",
    },
    {
      title: "KreaAI",
      description: "A modern KreaAI landing page crafted with precision — elegant typography, balanced spacing, and a clean visual hierarchy, Designed to inspire trust and showcase cutting-edge AI solutions with clarity and sophistication.",
    },
    {
      title: "Movie BoX",
      description: "A Movie Box application that allows users to browse, search, and explore movies with a modern and responsive UI. The app integrates with an external movie API to dynamically fetch real-time movie data.",
    },
  ]

  return (
    <section ref={sectionRef} id="projects" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="mb-12 sm:mb-16 text-center lg:text-left opacity-0 translate-y-8 transition-all duration-1000 ease-out">
          <div className="text-sm sm:text-base lg:text-lg font-bold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: '#228be6' }}>PROJECTS</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">What have I built?</h2>
        </div>

        {/* Projects Grid */}
        <div ref={projectsRef} className="opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 w-full ${
                  index === 0 || index === 1 || index === 2 ? 'cursor-pointer' : ''
                }`}
                onClick={
                  index === 0
                    ? scrollToHero
                    : index === 1
                    ? openKreaAI
                    : index === 2
                    ? openMovieBox
                    : undefined
                }
              >
                {/* Image */}
                <div className="aspect-video flex items-center justify-center relative overflow-visible p-2 sm:p-4">
                  {index === 0 ? (
                    <div className="relative w-full h-11/12 z-10">
                      <Image 
                        src="/wilson-portfolio.png" 
                        alt="Wilson Portfolio Project" 
                        fill
                        className="object-contain rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                      />
                    </div>
                  ) : index === 1 ? (
                    <div className="relative w-full h-11/12 z-10">
                      <Image 
                        src="/krea-ai-layout.png" 
                        alt="Krea AI Project" 
                        fill
                        className="object-contain rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                      />
                    </div>
                  ) : index === 2 ? (
                    <div className="relative w-full h-11/12 z-10">
                      <Image 
                        src="/movie-box.png" 
                        alt="Movie Box Project" 
                        fill
                        className="object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-xs">Image</span>
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-4 sm:p-6">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-700 mb-3 sm:mb-4">{project.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
