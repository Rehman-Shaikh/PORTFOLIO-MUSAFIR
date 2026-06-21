"use client";

import { motion } from "framer-motion";
import { skillsData } from "../../data/skills"; // Mapping array logic remains intact
import { Sigma, BarChart3, Presentation } from "lucide-react";

export default function SkillsPage() {
  // Data ko dynamic B.Sc. categories ke hisab se client-side par filter kiya
  const coreMath = skillsData.filter(s => s.category === "frontend"); // Frontend array slot matches Core Math
  const analyticalTools = skillsData.filter(s => s.category === "backend"); // Backend slot matches Analytical Tools
  const professionalAptitude = skillsData.filter(s => s.category === "tools"); // Tools slot matches Professional Aptitude

  return (
    <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* PAGE TITLE HEADER */}
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            Academic Competencies
          </motion.h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            A structured breakdown of my mathematical theories, analytical software tools, and professional strengths.
          </p>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* THREE-COLUMN CATEGORY MATRIX LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-fr">
          
          {/* CATEGORY 1: CORE MATHEMATICS */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-3xl shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08),0_4px_12px_-4px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_35px_-12px_rgba(0,0,0,0.4)] hover:shadow-[0_18px_35px_-10px_rgba(59,130,246,0.18)] hover:-translate-y-1 transition-all duration-300 space-y-6 transform flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
                <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-xl">
                  <Sigma className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Core Mathematics</h3>
              </div>
              
              <div className="space-y-4 mt-4">
                {coreMath.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center text-sm">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                    <span className={`px-2.5 py-0.5 text-xs font-mono rounded-md uppercase tracking-wider font-semibold ${
                      skill.level === "advanced" 
                        ? "bg-green-500/10 text-green-600" 
                        : "bg-amber-500/10 text-amber-600"
                    }`}>
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CATEGORY 2: ANALYTICAL TOOLS */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-3xl shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08),0_4px_12px_-4px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_35px_-12px_rgba(0,0,0,0.4)] hover:shadow-[0_18px_35px_-10px_rgba(59,130,246,0.18)] hover:-translate-y-1 transition-all duration-300 space-y-6 transform flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
                <div className="p-2.5 bg-purple-500/10 text-purple-500 rounded-xl">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Analytical Tools</h3>
              </div>
              
              <div className="space-y-4 mt-4">
                {analyticalTools.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center text-sm">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                    <span className={`px-2.5 py-0.5 text-xs font-mono rounded-md uppercase tracking-wider font-semibold ${
                      skill.level === "advanced" 
                        ? "bg-green-500/10 text-green-600" 
                        : "bg-amber-500/10 text-amber-600"
                    }`}>
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CATEGORY 3: ACADEMIC APTITUDE */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-3xl shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08),0_4px_12px_-4px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_35px_-12px_rgba(0,0,0,0.4)] hover:shadow-[0_18px_35px_-10px_rgba(59,130,246,0.18)] hover:-translate-y-1 transition-all duration-300 space-y-6 transform flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
                <div className="p-2.5 bg-green-500/10 text-green-500 rounded-xl">
                  <Presentation className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Professional Aptitude</h3>
              </div>
              
              <div className="space-y-4 mt-4">
                {professionalAptitude.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center text-sm">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                    <span className={`px-2.5 py-0.5 text-xs font-mono rounded-md uppercase tracking-wider font-semibold ${
                      skill.level === "advanced" 
                        ? "bg-green-500/10 text-green-600" 
                        : "bg-amber-500/10 text-amber-600"
                    }`}>
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}