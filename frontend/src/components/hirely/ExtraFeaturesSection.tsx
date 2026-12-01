'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import RollingButton from './RollingButton';

export default function ExtraFeaturesSection() {
  return (
    <section id="extra-features" className="py-12 md:py-16 bg-white">
      <div className="max-w-[1310px] mx-auto px-[15px]">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center max-w-[680px] mx-auto mb-14">
          <div
            data-aos="fade-up"
            className="inline-flex items-center justify-center text-[14px] font-medium text-[#5f616c] mb-4"
          >
            EXTRA FEATURES
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="80"
            style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on' }}
            className="font-creato text-[32px] sm:text-[36px] md:text-[50px] xl:text-[60px] font-medium md:tracking-[-1.8px] leading-[1.08] text-[#1c2035]"
          >
            Seamless operations and better outcomes.
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="mt-4 text-[16px] leading-[1.4] text-[#5f616c] max-w-[380px]"
          >
            Say goodbye to spreadsheets and scattered systems. Keep detailed employee records.
          </p>

          <div data-aos="fade-up" data-aos-delay="200" className="mt-7">
            <RollingButton label="Try Hirely" href="/portal/login" variant="navy" withArrow />
          </div>
        </div>

        {/* 2 Borderless Cards matching Prod exact layout (#f9f9f9 top Image-box + white Content-box below) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Smart Notifications & Reminders */}
          <div
            data-aos="fade-up"
            data-aos-delay="0"
            className="flex flex-col gap-5 group"
          >
            <div className="bg-[#f9f9f9] rounded-[20px] p-8 sm:p-10 flex items-center justify-center h-[350px] sm:h-[380px] overflow-hidden">
              <div className="relative w-full h-[280px] sm:h-[300px]">
                <Image
                  src="https://framerusercontent.com/images/nY2fm4gyM4iz99RhcdYKVueoMo.webp"
                  alt="Smart Notifications & Reminders"
                  fill
                  className="object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>

            <div className="px-1 bg-white">
              <span className="inline-block px-3 py-1 rounded-[10px] bg-[#ddffcd] text-[#1c2035] text-[13px] font-medium mb-3">
                Smarter
              </span>
              <h4 className="font-creato text-[22px] font-bold text-[#1c2035] tracking-[-0.02em] leading-[1.3] mb-2">
                Smart Notifications &amp; Reminders
              </h4>
              <p className="text-[15px] text-[#5f616c] leading-[1.45]">
                Stay ahead of critical tasks with automatic alerts and deadlines.
              </p>
            </div>
          </div>

          {/* Card 2: Plug-and-play integrations (Continuous Circular Orbit around Center Hirely Badge) */}
          <div
            data-aos="fade-up"
            data-aos-delay="120"
            className="flex flex-col gap-5 group"
          >
            <div className="bg-[#f9f9f9] rounded-[20px] p-8 sm:p-10 flex items-center justify-center h-[350px] sm:h-[380px] overflow-hidden">
              <div className="relative w-[260px] h-[260px] sm:w-[280px] sm:h-[280px]">
                {/* Orbiting Ring of 4 Corner Icons */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
                  className="absolute inset-0 rounded-full"
                >
                  {/* Top-Left Icon (counter-rotates to stay upright) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
                    className="absolute top-0 left-0 w-[68px] h-[68px]"
                  >
                    <Image
                      src="https://framerusercontent.com/images/lJl7HaBY7F90EzEB9uPFgl8UnE.svg"
                      alt="integration icon 1"
                      width={68}
                      height={68}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  {/* Top-Right Icon */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
                    className="absolute top-0 right-0 w-[68px] h-[68px]"
                  >
                    <Image
                      src="https://framerusercontent.com/images/bvJMKavEtcrLaPaPRX8JyMd640o.svg"
                      alt="integration icon 2"
                      width={68}
                      height={68}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  {/* Bottom-Left Icon */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
                    className="absolute bottom-0 left-0 w-[68px] h-[68px]"
                  >
                    <Image
                      src="https://framerusercontent.com/images/QkCBqWAj6PObEZkcFbzoVX053JU.svg"
                      alt="integration icon 3"
                      width={68}
                      height={68}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  {/* Bottom-Right Icon */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
                    className="absolute bottom-0 right-0 w-[68px] h-[68px]"
                  >
                    <Image
                      src="https://framerusercontent.com/images/vGUov3DkMVf4vCUp8MOhXsPMJW4.svg"
                      alt="integration icon 4"
                      width={68}
                      height={68}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                </motion.div>

                {/* Center Large Stationary Green Hirely Badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[112px] h-[112px] sm:w-[130px] sm:h-[130px] pointer-events-none">
                  <Image
                    src="https://framerusercontent.com/images/ee7W7pKYMRf5ukrjvy0QTlk.svg"
                    alt="Hirely center badge"
                    width={130}
                    height={130}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="px-1 bg-white">
              <span className="inline-block px-3 py-1 rounded-[10px] bg-[#ddffcd] text-[#1c2035] text-[13px] font-medium mb-3">
                Integrates
              </span>
              <h4 className="font-creato text-[22px] font-bold text-[#1c2035] tracking-[-0.02em] leading-[1.3] mb-2">
                Plug-and-play integrations with your favorite tools
              </h4>
              <p className="text-[15px] text-[#5f616c] leading-[1.45]">
                Give employees control over their own data—from updating personal info to managing leave requests—all through a secure, intuitive portal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
