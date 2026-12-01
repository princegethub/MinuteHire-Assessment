'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import RollingButton from './RollingButton';

const featuresData = [
  {
    id: 0,
    title: 'Seamless workflows with Hirely',
    subtitle:
      'Seamless Integration Across All HR Processes From recruitment to employee engagement, Hirely integrates all your HR processes into one platform.',
    image: 'https://framerusercontent.com/images/gwIEOFO3LCxBK9cLQ3qUjAZdHQ.webp?width=800&height=852',
    aspect: 'max-w-[440px] h-[420px] sm:h-[460px]',
  },
  {
    id: 1,
    title: 'Unified HR Operations, Simplified',
    subtitle:
      'Manage hiring, onboarding, payroll, and performance in one streamlined platform.',
    image: 'https://framerusercontent.com/images/5p1ZOSUPjUUsyivEDdnxgXYJzA.webp?width=800&height=672',
    aspect: 'max-w-[460px] h-[380px] sm:h-[420px]',
  },
  {
    id: 2,
    title: 'Modern HR, Built for Growing Teams',
    subtitle:
      'Scale your people operations with flexible tools designed to adapt as your company grows.',
    image: 'https://framerusercontent.com/images/vIngO9xI04yxuo8sndjCMzB0.webp?width=500&height=721',
    aspect: 'max-w-[380px] h-[430px] sm:h-[470px]',
  },
];

export default function KeyFeaturesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isManualScrolling = useRef(false);

  // Auto-sync active feature tab when user scrolls past each right-column card
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isManualScrolling.current) {
              setActiveTab(index);
            }
          });
        },
        {
          root: null,
          rootMargin: '-38% 0px -38% 0px',
          threshold: 0.1,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleTabClick = (idx: number) => {
    setActiveTab(idx);
    const target = cardRefs.current[idx];
    if (target) {
      isManualScrolling.current = true;
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        isManualScrolling.current = false;
      }, 700);
    }
  };

  return (
    <section id="features" className="py-14 md:py-16 bg-white">
      <div className="max-w-[1320px] mx-auto px-[15px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[60px] items-start">
          {/* LEFT COLUMN: Sticky on Desktop exactly like Prod */}
          <div className="lg:sticky lg:top-[120px] w-full max-w-[604px] space-y-8">
            {/* Header Block */}
            <div>
              <div
                data-aos="fade-up"
                className="text-[14px] font-medium text-[#5f616c] mb-4"
              >
                Key Features
              </div>

              <h2
                data-aos="fade-up"
                data-aos-delay="80"
                style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on' }}
                className="font-creato text-[32px] sm:text-[36px] md:text-[50px] xl:text-[60px] font-medium md:tracking-[-1.8px] leading-[1.08] text-[#1c2035]"
              >
                Hirely to match your HR and payroll needs.
              </h2>

              <p
                data-aos="fade-up"
                data-aos-delay="140"
                className="mt-4 text-[16px] leading-[1.4] text-[#5f616c]"
              >
                Concepts to fit your HR management app
              </p>

              <div
                data-aos="fade-up"
                data-aos-delay="200"
                className="mt-6"
              >
                <RollingButton label="Try Hirely" href="/portal/login" variant="navy" withArrow />
              </div>
            </div>

            {/* 3 Feature Selector Rows (Matches Prod active #f7f7f9 card & no focus ring) */}
            <div className="space-y-2 pt-2">
              {featuresData.map((f, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleTabClick(idx)}
                    className={`w-full text-left px-6 py-5 rounded-[16px] transition-colors duration-300 outline-none focus:outline-none focus-visible:outline-none ${
                      isActive ? 'bg-[#f9f9f9]' : 'bg-transparent hover:bg-[#f9f9f9]/60'
                    }`}
                  >
                    <h5 className="font-creato text-[17px] sm:text-[18px] font-bold text-[#1c2035] tracking-[-0.01em] leading-[1.3]">
                      {f.title}
                    </h5>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="text-[15px] text-[#5f616c] leading-[1.45] overflow-hidden"
                        >
                          {f.subtitle}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: 3 Vertically Stacked Scrolling Image Cards with AOS fade-up */}
          <div className="w-full space-y-12 sm:space-y-20">
            {featuresData.map((f, idx) => (
              <div
                key={f.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-aos="fade-up"
                data-aos-duration="750"
                className="w-full min-h-[460px] sm:min-h-[560px] rounded-[20px] bg-[#f9f9f9] flex items-center justify-center p-6 sm:p-10"
              >
                <div className={`relative w-full ${f.aspect}`}>
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    className="object-contain object-center"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
