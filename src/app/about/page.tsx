"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award, MapPin } from "lucide-react";

export default function AboutPage() {
  return (
    // Outer wrap container with clean background layer matching global layout rules
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col items-center px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      
      <div className="max-w-4xl w-full space-y-12">
        
        {/* 1. PAGE TITLE HEADER */}
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            About Me
          </motion.h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* 2. MAIN INTRO - Premium Floating 3D Block */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          // Upgraded to white surface base with tight, zero-warning premium shadows
          className="p-6 sm:p-8 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-3xl shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08),0_4px_12px_-4px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_35px_-12px_rgba(0,0,0,0.4)] space-y-4"
        >
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
            I am a dedicated student deeply passionate about numbers, logical problem-solving, and analytical thinking. My core focus lies in exploring abstract mathematical structures and applying quantitative methods to decipher complex patterns in data, science, and academic frameworks.
          </p>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 gap-2 font-semibold">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>Uttar Pradesh, India</span>
          </div>
        </motion.div>

        {/* 3. ACADEMIC & PROFILE TIMELINE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-fr">
          
          {/* Card 1: B.Sc. Mathematics */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-2xl shadow-[0_10px_25px_-8px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.4)] flex gap-4 h-full"
          >
            <div className="p-3 bg-blue-600/10 text-blue-600 rounded-xl h-fit shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">Graduation Stage</span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">B.Sc. in Mathematics</h3>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Academic Undergraduate Program</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Focusing heavily on Advanced Calculus, Linear Algebra, Real Analysis, Differential Equations, and Statistical Modelling methodologies.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Analytical & Practical Competencies */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-2xl shadow-[0_10px_25px_-8px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.4)] flex gap-4 h-full"
          >
            <div className="p-3 bg-purple-600/10 text-purple-600 rounded-xl h-fit shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold tracking-wider text-purple-600 dark:text-purple-400 uppercase">Core Strength</span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Quantitative & Teaching Aptitude</h3>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Problem Solving & Governance Focus</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Skilled in simplifying complex theorems, conducting logical data analysis, and exploring competitive structures aligned with educational systems.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}