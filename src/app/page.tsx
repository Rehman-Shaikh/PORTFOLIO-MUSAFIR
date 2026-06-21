"use client";

import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-max md:h-[calc(100vh-8rem)] flex flex-col justify-evenly items-center px-4 sm:px-6 lg:px-8 py-6 md:py-2 overflow-y-auto md:overflow-hidden bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      
      {/* PHOTO SECTION - Completely Static */}
      <div className="flex justify-center items-center pb-4 md:pb-0">
        <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white dark:border-gray-900 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] dark:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)]">
          <Image 
            src="/my-photo.png" 
            alt="Musafir Ali - B.Sc. Mathematics Portfolio"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* INTRO TEXT SECTION */}
      <div className="flex flex-col items-center justify-center space-y-3 max-w-2xl text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-950 dark:text-white leading-tight">
          Hi, I&apos;m <span className="text-blue-600 dark:text-blue-500">Musafir Ali</span>
        </h1>
        
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
          A B.Sc. Mathematics student interested in problem-solving and analytical thinking. I enjoy exploring mathematical concepts and applying them to understand patterns in science and everyday life.
        </p>
      </div>

      {/* UNIFORM NAVIGATION GRID - Clean transitions on hover only */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl px-4 mt-6 md:mt-2 auto-rows-fr">
        
        {/* CARD 1: ABOUT ME */}
        <Link href="/about" className="group block h-full">
          <div className="p-6 h-full bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.05)] dark:shadow-[0_10px_25px_-10px_rgba(0,0,0,0.3)] hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:shadow-[0_12px_24px_-8px_rgba(59,130,246,0.15)] flex flex-col justify-between transition-all duration-200">
            <div>
              <h3 className="text-xl font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">About Me</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">My background, education, and journey.</p>
            </div>
          </div>
        </Link>
        
        {/* CARD 2: PROJECTS */}
        <Link href="/projects" className="group block h-full">
          <div className="p-6 h-full bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.05)] dark:shadow-[0_10px_25px_-10px_rgba(0,0,0,0.3)] hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:shadow-[0_12px_24px_-8px_rgba(59,130,246,0.15)] flex flex-col justify-between transition-all duration-200">
            <div>
              <h3 className="text-xl font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">Projects</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">Mathematical Modelling, Statistics & Problem-Solving.</p>
            </div>
          </div>
        </Link>

        {/* CARD 3: SKILLS */}
        <Link href="/skills" className="group block h-full">
          <div className="p-6 h-full bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.05)] dark:shadow-[0_10px_25px_-10px_rgba(0,0,0,0.3)] hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:shadow-[0_12px_24px_-8px_rgba(59,130,246,0.15)] flex flex-col justify-between transition-all duration-200">
            <div>
              <h3 className="text-xl font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">Skills</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">Mathematics, Teaching, Analytical Thinking & Government Experience.</p>
            </div>
          </div>
        </Link>

        {/* CARD 4: CONTACT */}
        <Link href="/contact" className="group block h-full">
          <div className="p-6 h-full bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.05)] dark:shadow-[0_10px_25px_-10px_rgba(0,0,0,0.3)] hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:shadow-[0_12px_24px_-8px_rgba(59,130,246,0.15)] flex flex-col justify-between transition-all duration-200">
            <div>
              <h3 className="text-xl font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">Contact</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">Let&apos;s build something great together.</p>
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
}