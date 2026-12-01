'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Moon, Terminal } from 'lucide-react';

export default function DarkHighlightSection() {
  return (
    <section className="py-24 md:py-36 bg-neutral-950 text-white relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-neutral-800/30 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-neutral-400 bg-neutral-900 border border-neutral-800 mb-4">
            Customization & Developer Tools
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-100 leading-tight">
            Tailor your experience
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400">
            Our customizations go deep. Polymer is applicant tracking software that can flex to fit your needs perfectly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1: Dark Mode Enabled */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-neutral-800/80 bg-neutral-900/60 p-8 sm:p-10 flex flex-col justify-between overflow-hidden group hover:border-neutral-700 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-200 mb-6">
                <Moon className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-semibold text-neutral-100 mb-3">
                Dark mode enabled
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8">
                With support for both light and dark themes, Polymer fits in perfectly with the rest of your productivity suite.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950 shadow-2xl">
              <Image
                src="https://framerusercontent.com/images/Z4n6M4cFKCc04tSJgS24ZAy9nbg.png"
                alt="Settings screen in the Polymer hiring app"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          {/* Card 2: Jobs API Included */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-3xl border border-neutral-800/80 bg-neutral-900/60 p-8 sm:p-10 flex flex-col justify-between overflow-hidden group hover:border-neutral-700 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-200 mb-6">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-semibold text-neutral-100 mb-3">
                Jobs API included
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8">
                You can either use our ready-made job board or build your own front-end using our developer API.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950 shadow-2xl">
              <Image
                src="https://framerusercontent.com/images/ywNr7KPDUCfgWlnPfjY8eFhcps.png"
                alt="Account settings screen in Polymer"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
