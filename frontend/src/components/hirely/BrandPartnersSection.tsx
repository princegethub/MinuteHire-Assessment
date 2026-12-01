'use client';

import React from 'react';
import Image from 'next/image';

const partnerLogos = [
  'https://framerusercontent.com/images/7GuYx9u87JKU35UNCORUssb4bA.svg?width=114&height=20',
  'https://framerusercontent.com/images/FaCvCSGkDn6eeLG0tUhm5jUtg.svg?width=88&height=20',
  'https://framerusercontent.com/images/oSMbogYgqGUIClQGWtNEFfgpH4s.svg?width=51&height=22',
  'https://framerusercontent.com/images/fpEO9a4BZhTmSLMV0rLrTQD67zA.svg?width=55&height=20',
  'https://framerusercontent.com/images/xhRYYml0LEXRNkuBmtaiHXCM.svg?width=66&height=20',
];

export default function BrandPartnersSection() {
  return (
    <section className="py-10 md:py-14 bg-white overflow-hidden">
      <div className="max-w-[1310px] mx-auto px-[15px] text-center">
        {/* Exact single-line metric label matching Prod */}
        <p
          data-aos="fade-up"
          className="font-creato text-[15px] font-medium text-[#5f616c] mb-8"
        >
          Connect <span className="font-bold text-[#1c2035]">4,200+</span> High performing team
        </p>

        {/* Infinite Marquee */}
        <div data-aos="fade-up" data-aos-delay="100" className="relative w-full max-w-[1056px] mx-auto overflow-hidden mask-fade py-2">
          <div className="animate-marquee flex items-center gap-16 sm:gap-24 opacity-100">
            {[...partnerLogos, ...partnerLogos, ...partnerLogos, ...partnerLogos].map((src, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center transition-opacity hover:opacity-75"
              >
                <Image
                  src={src}
                  alt="partner brand logo"
                  width={110}
                  height={22}
                  className="h-[22px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
