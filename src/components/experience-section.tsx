import Image from "next/image"

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-[#ddeeff]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="text-lg font-bold uppercase tracking-wider mb-4" style={{ color: '#228be6' }}>EXPERIENCE</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">My professional journey</h2>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600"></div>

          <div className="space-y-16">
            {/* HNG Timeline Item */}
            <div className="relative pl-16">
              {/* Timeline Dot */}
              <div className="absolute left-3 top-6 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg ring-4 ring-blue-100"></div>
              
              {/* Timeline Content */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8">
                    {/* Left Side - Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-2xl font-bold text-gray-900">HNG</h3>
                        
                      </div>
                      <div className="text-sm text-gray-500 font-medium mb-2">September 2023</div>
                      <div className="text-lg font-semibold text-blue-600 mb-4">Front-end Developer</div>
                      <div className="text-gray-700 leading-relaxed space-y-3">
                        <p>
                          My responsibilities included building responsive user interfaces with <span className="font-semibold text-gray-900">React</span>, <span className="font-semibold text-gray-900">Next.js</span>, and <span className="font-semibold text-gray-900">Tailwind CSS</span>. I worked on integrating APIs to display dynamic data and improve user experience, while also collaborating with the team using <span className="font-semibold text-gray-900">Git/GitHub</span> and <span className="font-semibold text-gray-900">Agile practices</span>. I spent time debugging and optimizing the UI to ensure smoother and more efficient applications.
                        </p>
                      </div>
                    </div>

                    {/* Right Side - Logo */}
                    <div className="flex-shrink-0 mt-6 lg:mt-0">
                      <div className="w-48 h-24 bg-gray-50 rounded-lg flex items-center justify-center p-4 border border-gray-100">
                        <Image 
                          src="/hng-logo.png" 
                          alt="HNG Logo" 
                          width={160}
                          height={64}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* freeCodeCamp Timeline Item */}
            <div className="relative pl-16">
              {/* Timeline Dot */}
              <div className="absolute left-3 top-6 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg ring-4 ring-blue-100"></div>
              
              {/* Timeline Content */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8">
                    {/* Left Side - Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-2xl font-bold text-gray-900">freeCodeCamp</h3>
                      </div>
                      <div className="text-sm text-gray-500 font-medium mb-2">October 2023</div>
                      <div className="text-lg font-semibold text-blue-600 mb-4">Full-Stack Development</div>
                      <div className="text-gray-700 leading-relaxed space-y-3">
                        <p>
                          I completed the Fullstack Development program on freeCodeCamp, where I learned to build projects using <span className="font-semibold text-gray-900">HTML</span>, <span className="font-semibold text-gray-900">CSS</span>, <span className="font-semibold text-gray-900">JavaScript</span>, <span className="font-semibold text-gray-900">React</span>, <span className="font-semibold text-gray-900">Node.js</span>, <span className="font-semibold text-gray-900">Express</span>, and <span className="font-semibold text-gray-900">MongoDB</span>. The program emphasized hands-on practice, from designing responsive interfaces to developing and connecting backend APIs with databases. It gave me practical skills to create complete web applications from scratch.
                        </p>
                      </div>
                    </div>

                    {/* Right Side - Logo */}
                    <div className="flex-shrink-0 mt-6 lg:mt-0">
                      <div className="w-48 h-24 bg-gray-50 rounded-lg flex items-center justify-center p-4 border border-gray-100">
                        <Image 
                          src="/freecodecamp-logo.png" 
                          alt="FreeCodeCamp Logo" 
                          width={160}
                          height={64}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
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