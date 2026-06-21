"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Clean structural lock matching standard surface rules
    <footer className="w-full bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Main Flex Block - Balanced alignment for high-end professional feel */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500 dark:text-gray-400">
          
          {/* LEFT: STRICT BRAND COPYRIGHT & IDENTITY */}
          <div className="text-center sm:text-left space-y-1">
           
            <p className="text-gray-400 dark:text-gray-500 text-[11px]">
              © {currentYear} All rights reserved. Registered Portfolio Academic Asset.
            </p>
          </div>

          {/* RIGHT: PROFESSIONAL LIVE OPERATIONAL STATUS */}
          <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-900/80 px-3 py-1.5 rounded-full transition-all duration-300">
            {/* Elegant Pulsing Green Dot signaling system activity */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-[10px] font-mono tracking-wider uppercase text-gray-500 dark:text-gray-400">
              Active Portfolio · Matrix Online
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}