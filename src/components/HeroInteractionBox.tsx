// components/HeroInteractionBox.tsx
import { CheckCheck, UserCircle } from "lucide-react";

export default function HeroInteractionBox() {
  return (
    <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl h-64 sm:h-72 lg:h-80 [perspective:60rem]">
      <div
        className="w-full h-full bg-blue-600 
        bg-gradient-to-r from-black/10 to-black/50 
        transform-gpu rotate-x-[10deg] -rotate-y-[10deg] rotate-[2deg] 
        shadow-2xl shadow-black/30 overflow-hidden transition-all duration-500 ease-out
        rounded-lg cursor-pointer
        hover:rotate-x-[8deg] hover:-rotate-y-[8deg] hover:rotate-[1deg] 
        hover:scale-[1.02] hover:shadow-black/40
        active:scale-[0.98] active:transition-all active:duration-150"
        style={{
          boxShadow: '0 35px 80px -15px rgba(0, 0, 0, 0.4), 0 35px 40px -10px rgba(0, 0, 0, 0.2), 0 20px 25px -5px rgba(0, 0, 0, 0.1)',
          transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.5s ease-out'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 45px 100px -15px rgba(0, 0, 0, 0.5), 0 45px 50px -10px rgba(0, 0, 0, 0.3), 0 25px 35px -5px rgba(0, 0, 0, 0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 35px 80px -15px rgba(0, 0, 0, 0.4), 0 35px 40px -10px rgba(0, 0, 0, 0.2), 0 20px 25px -5px rgba(0, 0, 0, 0.1)';
        }}
      >
        {/* Navbar */}
        <div className="flex items-center justify-between px-2 sm:px-4 py-1 sm:py-2 text-white/80 text-xs sm:text-sm">
          <div className="font-semibold">HOVER ME LLC</div>
          <ul className="hidden sm:flex gap-2 lg:gap-4 text-xs">
            <li>.wilsonEase()</li>
            <li>.loves()</li>
            <li>.to()</li>
            <li>.design()</li>
            <li>.beautiful()</li>
            <li>.layout()</li>
          </ul>
        </div>

        {/* Inner Grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:gap-6 h-full w-full p-2 sm:p-4 lg:p-6 items-center justify-items-center">
          {/* Left Frame */}
          <div className="flex flex-col items-center w-full max-w-32 sm:max-w-40 lg:max-w-48 h-full max-h-40 sm:max-h-48 lg:max-h-56 border-2 sm:border-3 lg:border-4 border-white/70 rounded-lg text-white/70">
            <UserCircle className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 mt-2 sm:mt-3 lg:mt-4" />
            {/* Description Lines */}
            <div className="space-y-1 sm:space-y-2 mt-2 sm:mt-3 lg:mt-4">
              <div className="flex gap-1 sm:gap-2">
                <div className="w-3 sm:w-4 lg:w-6 h-0.5 sm:h-1 bg-red-500 rounded"></div>
                <div className="w-6 sm:w-8 lg:w-12 h-0.5 sm:h-1 bg-orange-500 rounded"></div>
                <div className="w-8 sm:w-10 lg:w-16 h-0.5 sm:h-1 bg-yellow-500 rounded"></div>
              </div>
              <div className="flex gap-1 sm:gap-2">
                <div className="w-4 sm:w-6 lg:w-8 h-0.5 sm:h-1 bg-blue-500 rounded"></div>
                <div className="w-7 sm:w-10 lg:w-14 h-0.5 sm:h-1 bg-purple-500 rounded"></div>
                <div className="w-5 sm:w-7 lg:w-10 h-0.5 sm:h-1 bg-pink-500 rounded"></div>
              </div>
              <div className="flex gap-1 sm:gap-2">
                <div className="w-7 sm:w-10 lg:w-14 h-0.5 sm:h-1 bg-green-500 rounded"></div>
                <div className="w-10 sm:w-14 lg:w-20 h-0.5 sm:h-1 bg-blue-400 rounded"></div>
              </div>
            </div>
          </div>

          {/* Right Frame */}
          <div className="flex flex-col items-start w-full max-w-32 sm:max-w-40 lg:max-w-48 h-full max-h-40 sm:max-h-48 lg:max-h-56 text-white">
            <h1 className="text-xs sm:text-sm lg:text-lg font-bold mb-2 sm:mb-3 lg:mb-4">&lt;h1&gt; Hello! &lt;/h1&gt;</h1>
            <ul className="space-y-1 sm:space-y-2">
              {[
                "red",
                "orange",
                "yellow",
                "green",
                "blue",
              ].map((color, idx) => (
                <li key={idx} className="flex items-center gap-1 sm:gap-2">
                  <CheckCheck className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-green-400" />
                  <div
                    className={`h-1 sm:h-1.5 lg:h-2 w-16 sm:w-24 lg:w-32 rounded bg-${color}-500`}
                  ></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}