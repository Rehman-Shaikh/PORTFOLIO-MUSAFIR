"use client";

import { motion } from "framer-motion";
import { projectsData } from "../../data/projects"; // Path layout checks perfectly
import { ExternalLink, Binary } from "lucide-react";

export default function ProjectsPage() {
  return (
    // Outer container ko light mode me off-white background diya
    <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* PAGE TITLE HEADER */}
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            Academic & Analytical Projects
          </motion.h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A showcase of my work in mathematical modelling, statistical insights, data analysis, and quantitative frameworks.
          </p>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* DYNAMIC PROJECTS GRID MAPPING - Controlled with uniform rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 auto-rows-fr">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              // High-contrast stark white bg, layered 3D shadows, aur hover transform scale-up logic injected
              className="group bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-3xl overflow-hidden shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08),0_4px_12px_-4px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_35px_-12px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(59,130,246,0.25)] hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:-translate-y-2 flex flex-col justify-between transition-all duration-300 transform"
            >
              {/* Inner Card Content Padding */}
              <div className="p-6 sm:p-8 space-y-4">
                {/* Top Badge Area */}
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-blue-600/10 text-blue-600 rounded-xl">
                    <Binary className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-gray-400 dark:text-gray-500">{project.date}</span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Badges Row */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((techItem) => (
                    <span 
                      key={techItem}
                      className="px-3 py-1 text-xs font-medium bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 rounded-lg"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* Upgraded Bottom Action Area - Clean Layout without GitHub SVG code */}
              <div className="px-6 py-4 bg-gray-100/80 dark:bg-gray-950/60 border-t border-gray-200/60 dark:border-gray-800/80 flex items-center justify-between">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                >
                  <span>Project Case Study</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                
                <span className="text-xs font-medium text-gray-400 cursor-not-allowed italic">
                  Analysis Active
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}