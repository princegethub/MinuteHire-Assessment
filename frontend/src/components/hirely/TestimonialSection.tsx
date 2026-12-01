'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const QUOTE_TEXT =
  'Hirely has redefined the way I manage recruitment, employee engagement, and HR workflows.';

function ScrollChar({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}

export default function TestimonialSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.55'],
  });

  const words = QUOTE_TEXT.split(' ');
  const totalChars = QUOTE_TEXT.length;
  let charCounter = 0;

  return (
    <section
      ref={containerRef}
      className="relative py-20 md:py-28 bg-white text-[#1c2035] overflow-hidden"
    >
      {/* Full-height pastel gradient wave pattern matching Prod */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="https://framerusercontent.com/images/Lwm1GJdEAMHmmBnJTpu5TxQRerc.webp?width=2160&height=603"
          alt="testimonial background pattern"
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="max-w-[1310px] mx-auto px-[15px] text-center relative z-10">
        {/* Quote Icon */}
        <div
          data-aos="zoom-in"
          data-aos-duration="600"
          className="w-[46px] h-[36px] mx-auto mb-8 relative"
        >
          <Image
            src="https://framerusercontent.com/images/vbtfcAzvfZZsJREtLWRxqSNeNpY.svg?width=55&height=42"
            alt="quote icon"
            width={46}
            height={36}
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Scroll-Reveal Character-by-Character Opacity Text */}
        <h3 className="font-creato text-[26px] sm:text-[34px] md:text-[36px] font-medium tracking-[-0.03em] leading-[1.24] text-[#1c2035] text-center max-w-[752px] mx-auto flex flex-wrap justify-center gap-x-[0.26em]">
          {words.map((word, wIdx) => {
            const wordStartIdx = charCounter;
            charCounter += word.length + 1;
            return (
              <span key={wIdx} className="inline-block whitespace-nowrap">
                {word.split('').map((ch, cIdx) => {
                  const globalIdx = wordStartIdx + cIdx;
                  const start = globalIdx / totalChars;
                  const end = Math.min(1, (globalIdx + 3) / totalChars);
                  return (
                    <ScrollChar
                      key={cIdx}
                      char={ch}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  );
                })}
              </span>
            );
          })}
        </h3>

        {/* Author Signature with 'attracts' logo + divider + Leo Geidt / Founder */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-10 flex items-center justify-center gap-5"
        >
          <Image
            src="https://framerusercontent.com/images/JrOUAUQNW3Tnxjlxrkf5xkNeAI.svg?width=114&height=20"
            alt="attracts logo"
            width={114}
            height={20}
            className="h-[20px] w-auto object-contain"
          />
          <div className="h-9 w-[1px] bg-[#1c2035]/15" />
          <div className="text-left leading-tight">
            <div className="font-creato text-[15px] font-bold text-[#1c2035]">
              Leo Geidt
            </div>
            <div className="text-[13px] text-[#5f616c] mt-0.5">
              Founder
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
