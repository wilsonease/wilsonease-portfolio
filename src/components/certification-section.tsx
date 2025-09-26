'use client'

import { useEffect, useRef } from "react"
import { Award, Calendar, CheckCircle } from "lucide-react"
import Image from "next/image"

export function CertificationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const certificationsRef = useRef<HTMLDivElement>(null)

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

    const elements = [headerRef.current, certificationsRef.current]
    elements.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const certification = {
    title: "Professional Web Development Certificate",
    issuer: "freeCodeCamp",
    date: "2024",
    description: "Comprehensive certification demonstrating expertise in modern web development practices, including frontend and backend technologies, responsive design, and best coding practices.",
    skills: ["JavaScript", "React", "Node.js", "HTML/CSS", "Git", "API Development"]
  }

  return (
    <section ref={sectionRef} id="certification" className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-16 text-center opacity-0 translate-y-8 transition-all duration-1000 ease-out">
          <div className="text-lg font-bold uppercase tracking-wider mb-4" style={{ color: '#228be6' }}>CERTIFICATION</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Professional Credential</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Validating my expertise through industry recognized professional certification
          </p>
        </div>

        {/* Single Certificate */}
        <div ref={certificationsRef} className="opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-300">
          <div className="max-w-4xl mx-auto">
            <div className="group bg-white rounded-3xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 relative overflow-hidden">
              {/* Background decorations */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full -translate-y-20 translate-x-20 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-200 to-blue-300 rounded-full translate-y-16 -translate-x-16 opacity-30 group-hover:scale-125 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left Side - Certificate Image */}
                  <div className="order-2 lg:order-1">
                    <div className="relative">
                      {/* Certificate Image */}
                      <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-200">
                        <Image
                          src="/freecodecamp-certificate.png"
                          alt="FreeCodeCamp Certificate"
                          fill
                          className="object-contain bg-white p-4 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Certificate Details */}
                  <div className="order-1 lg:order-2 space-y-6">
                    {/* Header */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#228be6] to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Award className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex items-center text-gray-500 bg-gray-50 px-4 py-2 rounded-full">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="font-medium">{certification.date}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 group-hover:text-[#228be6] transition-colors duration-300 leading-tight">
                        {certification.title}
                      </h3>
                      
                      <p className="text-[#228be6] font-bold text-xl">{certification.issuer}</p>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-lg leading-relaxed">{certification.description}</p>

                    {/* Skills */}
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-gray-800">Skills Covered:</h4>
                      <div className="flex flex-wrap gap-3">
                        {certification.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-4 py-2 bg-gradient-to-r from-blue-50 to-blue-100 text-[#228be6] font-medium rounded-full border border-blue-200 group-hover:border-blue-300 group-hover:shadow-md transition-all duration-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Verification Badge */}
                    <div className="pt-4 flex items-center text-green-600 bg-green-50 p-4 rounded-xl">
                      <CheckCircle className="w-6 h-6 mr-3" />
                      <span className="font-semibold text-lg">Verified Professional Credential</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}