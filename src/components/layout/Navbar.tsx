"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { Sun, Moon, Menu, X } from "lucide-react";
// 1. Next.js ka Image component import kijiye logo ke liye
import Image from "next/image";

// Multi-page paths matrix setup
const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Mobile toggle switch track

  // Hydration break se bachne ke liye mount hook check
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* 2. BRAND LOGO IMAGE + TEXT SETUP */}
            <div className="shrink-0">
              <Link href="/" className="flex items-center gap-2.5 group">
                {/* Logo ka image container block */}
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 shadow-sm group-hover:scale-105 transition-transform duration-200">
                  <Image
                    src="/logo.png"
                    alt="Musafir Ali Logo"
                    fill
                    sizes="70px" // 🚀 FIXED: Sizing value absolute matching to parent container (w-8 = 32px)
                    className="object-contain p-0.5" // 🚀 FIXED: Changed from object-cover to object-contain with light padding for elegant fit
                    priority
                  />
                </div>
                {/* Logo Text - Musafir Ali name synchronization */}
                <span className="text-base font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">
                  Musafir Ali
                </span>
              </Link>
            </div>

          {/* 3. DESKTOP NAVIGATION SYSTEM */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* 4. THEME TOGGLE + ACTION CONTROLS */}
          <div className="hidden md:flex items-center space-x-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              </button>
            )}

            <Link
              href="/contact"
              className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-full transition-all active:scale-95 shadow-sm"
            >
              Contact Me ↗
            </Link>
          </div>

          {/* 5. MOBILE LAYOUT TOGGLE CONTROLS */}
          <div className="flex items-center md:hidden space-x-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              </button>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900 focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* 6. MOBILE MENU PANEL EXTENSION */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950 transition-all duration-200">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-xl text-base font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}