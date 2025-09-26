import { Linkedin, Twitter, Github } from "lucide-react"

export function SocialSidebar() {
  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className="flex flex-col space-y-3 bg-white/90 backdrop-blur-sm rounded-2xl p-3 shadow-lg border border-gray-100">
        <a
          href="https://www.linkedin.com/in/wilson-adejoh/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 hover:bg-blue-100 hover:text-blue-700 hover:scale-110 transition-all duration-300 group"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
        </a>
        <a
          href="https://x.com/WilsonEase"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center text-sky-500 hover:bg-sky-100 hover:text-sky-600 hover:scale-110 transition-all duration-300 group"
          aria-label="Twitter"
        >
          <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
        </a>
        <a
          href="https://github.com/wilsonease"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:scale-110 transition-all duration-300 group"
          aria-label="GitHub"
        >
          <Github className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
        </a>
      </div>
    </div>
  )
}
