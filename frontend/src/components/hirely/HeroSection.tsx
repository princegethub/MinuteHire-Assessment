'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import RollingButton from './RollingButton';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Smooth spring-driven scroll transform: starts tilted at bottom fold -> flattens smoothly on scroll
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 25,
    mass: 0.45,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.45], [30, 0]);
  const scale = useTransform(smoothProgress, [0, 0.45], [0.94, 1]);
  const translateY = useTransform(smoothProgress, [0, 0.45], [0, 0]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative pt-[160px] sm:pt-[190px] lg:pt-[206px] pb-16 md:pb-24 overflow-hidden bg-white"
    >
      {/* Full-width pastel green-to-blue gradient mesh with frosted white card & crisp bottom edge */}
      <div className="absolute top-0 left-0 right-0 h-[645px] sm:h-[750px] lg:h-[815px] pointer-events-none z-0 overflow-hidden">
        <Image
          src="https://framerusercontent.com/images/e04d4WPQCY488uJ2B4J0CSuII.webp?width=2880&height=1618"
          alt="background gradient"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 max-w-[1310px] mx-auto px-[15px] flex flex-col items-center">
        {/* Heading Wrapper */}
        <div className="flex flex-col items-center text-center gap-6 w-full">
          {/* White Pill Badge: Simple and integrated HR tools */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 100, mass: 1, delay: 0 }}
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-[12px] bg-white  shadow-[0_4px_20px_0_rgba(28,32,53,0.06)] text-[14px] font-medium leading-[1.4] text-[#5f616c]"
          >
            Simple and integrated HR tools
          </motion.div>

          {/* Two-Line H1 matching exact Framer Creato Display scale (86px desktop) & Prod spring slide */}
          <div className="flex flex-col items-center">
            <div className="py-1">
              <motion.h1
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 100, mass: 1, delay: 0.1 }}
                style={{
                  fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on',
                }}
                className="font-creato text-[40px] sm:text-[50px] md:text-[70px] xl:text-[86px] font-medium md:tracking-[-2.58px] leading-[1.08] text-[#1c2035] text-center"
              >
                Hirely, Simple
              </motion.h1>
            </div>
            <div className="pb-2">
              <motion.h1
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 100, mass: 1, delay: 0.2 }}
                style={{
                  fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on',
                }}
                className="font-creato text-[40px] sm:text-[50px] md:text-[70px] xl:text-[86px] font-medium md:tracking-[-2.58px] leading-[1.08] text-[#1c2035] text-center"
              >
                and hassle-free
              </motion.h1>
            </div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 100, mass: 1, delay: 0.3 }}
            className="text-[16px] sm:text-[17px] leading-[1.45] text-[#5f616c] max-w-[400px] mx-auto text-center font-medium"
          >
            Simple payroll, integrated HR tools, and expert support, all in one place.
          </motion.p>

          {/* Buttons: Lime 'Try Hirely for free' + White 'Book a demo' */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 100, mass: 1, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <RollingButton label="Try Hirely for free" href="/portal/login" variant="lime" />
            <RollingButton label="Book a demo" href="#benefits" variant="white" />
          </motion.div>
        </div>

        {/* 3D Scroll-Animated Dashboard Preview matching exact Framer center-pivot perspective */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 100, mass: 1, delay: 0.45 }}
          className="mt-8 sm:mt-10 lg:mt-[24px] w-full max-w-[1064px] mx-auto"
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={{
              rotateX,
              scale,
              y: translateY,
              transformPerspective: 1200,
              transformOrigin: 'center center',
            }}
            className="relative w-full aspect-[4244/3144] rounded-[16px] sm:rounded-[20px] overflow-hidden shadow-[0_-46px_80px_rgba(28,32,53,0.1)] bg-white border border-[#e2e4e9]/80 will-change-transform"
          >
            <Image
              src="https://framerusercontent.com/images/3G1rfzUNYT3vWyVXOhlq5p5r8.webp?width=4244&height=3144"
              alt="Hirely Dashboard Mockup"
              fill
              priority
              className="object-cover object-top"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
