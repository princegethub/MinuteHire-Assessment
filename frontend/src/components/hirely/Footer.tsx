'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer id="footer" className="bg-white text-[#1c2035] pt-16 pb-12 border-t border-[#e2e4e9]">
      <div className="max-w-[1310px] mx-auto px-[15px]">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-10 pb-14 border-b border-[#e2e4e9]">
          {/* Brand & Email column */}
          <div className="space-y-6 flex-shrink-0">
            <Link href="/" className="inline-block">
              <Image
                src="https://framerusercontent.com/images/9mqX3gNRXdFSTIW2V1aLHXWaGI.svg"
                alt="Hirely logo"
                width={92}
                height={27}
                className="h-[27px] w-auto object-contain"
              />
            </Link>

            <div>
              <div className="text-[13px] font-medium text-[#91939f] mb-1">
                Email
              </div>
              <a
                href="mailto:support@onixtheme.com"
                className="text-[15px] font-medium text-[#1c2035] hover:text-[#5f616c] transition-colors"
              >
                support@onixtheme.com
              </a>
            </div>
          </div>

          <div className="w-full lg:max-w-[835px] flex flex-col sm:flex-row sm:justify-between gap-10">
            <div className="flex flex-wrap gap-10 sm:gap-14 xl:gap-[100px]">
              {/* Pages */}
              <div>
                <h4 className="font-creato text-[14px] font-medium text-[#1c2035] mb-4">
                  Pages
                </h4>
                <ul className="space-y-2.5 text-[14px] text-[#5f616c]">
                  <li>
                    <a href="#features" className="hover:text-[#1c2035] transition-colors">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#benefits" className="hover:text-[#1c2035] transition-colors">
                      Company
                    </a>
                  </li>
                  <li>
                    <a href="#app" className="hover:text-[#1c2035] transition-colors">
                      Article
                    </a>
                  </li>
                  <li>
                    <a href="#extra-features" className="hover:text-[#1c2035] transition-colors">
                      Article Single
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-[#1c2035] transition-colors">
                      Pricing
                    </a>
                  </li>
                </ul>
              </div>

              {/* Utility + Policy */}
              <div>
                <h4 className="font-creato text-[14px] font-medium text-[#1c2035] mb-4">
                  Utility
                </h4>
                <ul className="space-y-2.5 text-[14px] text-[#5f616c]">
                  <li>
                    <Link href="/portal/login" className="text-emerald-700 font-medium hover:text-emerald-900 transition-colors">
                      RBAC Portal
                    </Link>
                  </li>
                  <li>
                    <Link href="/portal/student" className="hover:text-[#1c2035] transition-colors">
                      Student AI
                    </Link>
                  </li>
                  <li>
                    <Link href="/portal/teacher" className="hover:text-[#1c2035] transition-colors">
                      Teacher AI
                    </Link>
                  </li>
                  <li>
                    <Link href="/portal/admin" className="hover:text-[#1c2035] transition-colors">
                      Admin Logs
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Policy */}
              <div>
                <h4 className="font-creato text-[14px] font-medium text-[#1c2035] mb-4">
                  Policy
                </h4>
                <ul className="space-y-2.5 text-[14px] text-[#5f616c]">
                  <li>
                    <a href="#privacy" className="hover:text-[#1c2035] transition-colors">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#terms" className="hover:text-[#1c2035] transition-colors">
                      Terms &amp; Conditions
                    </a>
                  </li>
                  <li>
                    <a
                      href="http://localhost:5001/swagger"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#1c2035] transition-colors"
                    >
                      Swagger Docs
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Newsletter */}
            <div className="w-full sm:max-w-[298px]">
              <h4 className="font-creato text-[14px] font-medium text-[#1c2035] mb-4">
                Newsletter
              </h4>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-2.5">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2.5 text-[14px] bg-[#f3f3f7] rounded-[10px] border border-[#e2e4e9] focus:outline-none focus:ring-2 focus:ring-[#1c2035] focus:bg-white text-[#1c2035]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-[10px] text-[14px] font-medium text-white bg-[#1c2035] hover:bg-[#252a45] transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[13px] text-[#91939f] gap-4">
          <div>© Copyright 2025 | Design &amp; Developed By Onixtheme</div>
          <div>MinuteHire Full Stack Assessment</div>
        </div>
      </div>
    </footer>
  );
}
