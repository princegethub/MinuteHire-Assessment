'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, Mic, Shield, GraduationCap, School, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RollingButton from './RollingButton';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'home' | 'pages' | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-transparent transition-all">
      <div className="max-w-[1310px] mx-auto px-[15px]">
        <div className="flex items-center justify-between h-[76px]">
          {/* Left: Logo + Nav Links (Matching Framer Navbar Layout) */}
          <div className="flex items-center gap-8 lg:gap-[125px]">
            <Link href="/" className="flex items-center flex-shrink-0">
              <Image
                src="https://framerusercontent.com/images/9mqX3gNRXdFSTIW2V1aLHXWaGI.svg?width=92&height=27"
                alt="Hirely logo"
                width={92}
                height={27}
                priority
                className="h-[27px] w-auto object-contain"
              />
            </Link>

            {/* Desktop Navlinks */}
            <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#222222]">
              {/* Home Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('home')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 py-2 text-[#222222] hover:text-[#5f616c] transition-colors"
                >
                  <span>Home</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#5f616c] transition-transform duration-200 ${
                      openDropdown === 'home' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'home' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full w-48 bg-white rounded-[14px] border border-[#e2e4e9] shadow-[0_18px_36px_rgba(28,32,53,0.1)] p-2 z-50"
                    >
                      <a
                        href="#home"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3 py-2 rounded-[8px] text-[14px] text-[#1c2035] hover:bg-[#f3f3f7] transition-colors"
                      >
                        Home V1 (Main)
                      </a>
                      <a
                        href="#benefits"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3 py-2 rounded-[8px] text-[14px] text-[#5f616c] hover:text-[#1c2035] hover:bg-[#f3f3f7] transition-colors"
                      >
                        Benefits Overview
                      </a>
                      <Link
                        href="/portal/login"
                        className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[14px] text-emerald-700 bg-emerald-50/70 hover:bg-emerald-100/80 transition-colors mt-1 font-medium"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>AI Voice Portal</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Pages Dropdown (includes Task 2 RBAC pages + SaaS sections) */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('pages')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 py-2 text-[#222222] hover:text-[#5f616c] transition-colors"
                >
                  <span>Pages</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#5f616c] transition-transform duration-200 ${
                      openDropdown === 'pages' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'pages' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full w-60 bg-white rounded-[14px] border border-[#e2e4e9] shadow-[0_18px_36px_rgba(28,32,53,0.1)] p-2 z-50"
                    >
                      <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#91939f]">
                        Task 2: RBAC &amp; Voice AI
                      </div>
                      <Link
                        href="/portal/login"
                        className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[14px] text-[#1c2035] hover:bg-[#f3f3f7] transition-colors"
                      >
                        <Shield className="w-3.5 h-3.5 text-purple-600" />
                        <span>RBAC Login Portal</span>
                      </Link>
                      <Link
                        href="/portal/student"
                        className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[14px] text-[#1c2035] hover:bg-[#f3f3f7] transition-colors"
                      >
                        <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Student Voice AI</span>
                      </Link>
                      <Link
                        href="/portal/teacher"
                        className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[14px] text-[#1c2035] hover:bg-[#f3f3f7] transition-colors"
                      >
                        <School className="w-3.5 h-3.5 text-blue-600" />
                        <span>Teacher Voice AI</span>
                      </Link>
                      <Link
                        href="/portal/admin"
                        className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[14px] text-[#1c2035] hover:bg-[#f3f3f7] transition-colors"
                      >
                        <Shield className="w-3.5 h-3.5 text-[#1c2035]" />
                        <span>Admin Activity Logs</span>
                      </Link>
                      <a
                        href="http://localhost:5001/swagger"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[14px] text-[#5f616c] hover:text-[#1c2035] hover:bg-[#f3f3f7] transition-colors border-t border-[#f0f0f0] mt-1 pt-2"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Swagger OpenAPI Docs</span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a href="#features" className="text-[#222222] hover:text-[#5f616c] transition-colors">
                Features
              </a>
              <a href="#app" className="text-[#222222] hover:text-[#5f616c] transition-colors">
                Company
              </a>
              <a href="#faq" className="text-[#222222] hover:text-[#5f616c] transition-colors">
                Resources
              </a>
            </nav>
          </div>

          {/* Right Action Buttons (Exact match to screenshots: Pricing + Contact) */}
          <div className="hidden md:flex items-center gap-3">
            <RollingButton label="Pricing" href="#extra-features" variant="white" />
            <RollingButton label="Contact" href="#footer" variant="navy" />
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-[10px] text-[#1c2035] hover:bg-[#f3f3f7]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-[#e2e4e9] bg-white px-5 pt-3 pb-6 space-y-2 shadow-xl overflow-hidden"
          >
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[15px] font-medium text-[#1c2035] py-2"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[15px] font-medium text-[#5f616c] py-2"
            >
              Features
            </a>
            <a
              href="#app"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[15px] font-medium text-[#5f616c] py-2"
            >
              Company
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[15px] font-medium text-[#5f616c] py-2"
            >
              Resources
            </a>
            <Link
              href="/portal/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[15px] font-medium text-emerald-700 py-2"
            >
              Task 2: RBAC Voice AI Portal
            </Link>

            <div className="pt-3 flex flex-col gap-2.5">
              <RollingButton label="Try Hirely for free" href="/portal/login" variant="lime" className="w-full" />
              <RollingButton label="Contact" href="#footer" variant="navy" className="w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
