'use client';

import React from 'react';
import Image from 'next/image';
import RollingButton from './RollingButton';

const benefitCards = [
  {
    title: 'Fully Integrated',
    description: 'Connects with all major accounting software and pension schemes.',
    icon: 'https://framerusercontent.com/images/6dM3NzpNkDvcxj6z1JBBxPmsnE.svg?width=31&height=30',
  },
  {
    title: 'Expert Support',
    description: 'Get fast, accurate help from HR and payroll professionals.',
    icon: 'https://framerusercontent.com/images/ypVEKHi71qsKSMz0eemskTuMA.svg?width=31&height=30',
  },
  {
    title: 'Time-Saving',
    description: 'Run payroll in minutes, onboard employees easily, automate tasks.',
    icon: 'https://framerusercontent.com/images/D1jYJ1uqslk6zVwUc83UisNN0Pk.svg?width=31&height=30',
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-14 md:py-16 bg-white">
      <div className="max-w-[1310px] mx-auto px-[15px]">
        {/* Centered Header Block matching Prod flat aesthetic */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div
            data-aos="fade-up"
            className="inline-flex items-center justify-center px-3 py-1.5 rounded-[10px] bg-white text-[14px] font-medium text-[#5f616c] mb-5"
          >
            Benefits
          </div>

          <div data-aos="fade-up" data-aos-delay="80">
            <h2
              style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on' }}
              className="font-creato text-[32px] sm:text-[36px] md:text-[50px] xl:text-[60px] font-medium md:tracking-[-1.8px] leading-[1.1] text-[#1c2035]"
            >
              Save time
            </h2>
            <h2
              style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on' }}
              className="font-creato text-[32px] sm:text-[36px] md:text-[50px] xl:text-[60px] font-medium md:tracking-[-1.8px] leading-[1.1] text-[#1c2035]"
            >
              Stay compliant
            </h2>
          </div>

          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="mt-5 text-[16px] leading-[1.4] text-[#5f616c] max-w-[380px] font-medium"
          >
            Simple payroll, integrated HR tools, and expert support, all in one place.
          </p>

          <div data-aos="fade-up" data-aos-delay="200" className="mt-7">
            <RollingButton label="Try Hirely" href="/portal/login" variant="navy" withArrow />
          </div>
        </div>

        {/* 3 Flat Centered White Columns with AOS fade-up */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] max-w-[1032px] mx-auto">
          {benefitCards.map((card, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="bg-white px-4 py-2 flex flex-col items-center text-center group"
            >
              <div className="mb-5 group-hover:scale-110 transition-transform duration-300">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={31}
                  height={30}
                  className="w-[31px] h-[30px] object-contain"
                />
              </div>

              <h3 className="font-creato text-[22px] font-bold text-[#1c2035] mb-2.5 tracking-[-0.02em]">
                {card.title}
              </h3>

              <p className="text-[15px] text-[#5f616c] leading-[1.45] max-w-[270px]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
