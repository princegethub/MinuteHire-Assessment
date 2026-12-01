'use client';

import React from 'react';
import Image from 'next/image';
import RollingButton from './RollingButton';

export default function AppPayrollSection() {
  return (
    <section id="app" className="py-12 md:py-16 bg-white">
      <div className="max-w-[1310px] mx-auto px-[15px]">
        {/* Centered Header with exact 2-line "Make payroll a / breeze." wrap */}
        <div className="flex flex-col items-center text-center max-w-[460px] mx-auto mb-12">
          <div
            data-aos="fade-up"
            className="inline-flex items-center justify-center text-[14px] font-medium text-[#5f616c] mb-4"
          >
            APP
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="80"
            style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on' }}
            className="font-creato text-[32px] sm:text-[36px] md:text-[50px] xl:text-[60px] font-medium md:tracking-[-1.8px] leading-[1.08] text-[#1c2035] max-w-[420px]"
          >
            Make payroll a breeze.
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="mt-4 text-[16px] leading-[1.4] text-[#5f616c] max-w-[380px]"
          >
            Hirely connects with the tools you already use to make payroll a breeze.
          </p>

          <div data-aos="fade-up" data-aos-delay="200" className="mt-7">
            <RollingButton label="Try Hirely" href="/portal/login" variant="navy" withArrow />
          </div>
        </div>

        {/* Exact Asymmetric 414px + 630px Cards Layout matching Prod */}
        <div className="flex flex-col lg:flex-row items-stretch gap-5 max-w-[1064px] mx-auto">
          {/* Left Card (~414px, soft #f9f9f9 background) */}
          <div
            data-aos="fade-up"
            data-aos-delay="0"
            className="lg:w-[414px] flex-shrink-0 bg-[#f9f9f9] rounded-[20px] pt-10 px-8 pb-8 flex flex-col justify-between gap-10 overflow-hidden group"
          >
            <div className="relative w-full aspect-[816/903] max-h-[340px] mx-auto">
              <Image
                src="https://framerusercontent.com/images/O5jt3MDTqarMcEocltkL6IZ6Fc.webp?width=816&height=903"
                alt="Accurate & timely payments"
                fill
                className="object-contain object-center group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="text-left">
              <h3 className="font-creato text-[22px] font-bold text-[#1c2035] mb-2">
                Accurate &amp; timely payments
              </h3>
              <p className="text-[15px] text-[#5f616c] leading-[1.45]">
                Automatically calculate salaries, deductions, and bonuses to ensure employees.
              </p>
            </div>
          </div>

          {/* Right Card (~630px, FULL mint-green #ddffcd background from top to bottom, button bottom-right) */}
          <div
            data-aos="fade-up"
            data-aos-delay="120"
            className="flex-1 bg-[#ddffcd] rounded-[20px] overflow-hidden flex flex-col justify-between group"
          >
            <div className="relative w-full aspect-[1260/1060] max-h-[410px] overflow-hidden">
              <Image
                src="https://framerusercontent.com/images/IVPglFa7KALqHqHYbT9WEKdu0Os.webp?width=1260&height=1060"
                alt="Compliance made easy"
                fill
                className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="180"
              className="px-7 sm:px-8 pb-8 pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-5 text-left"
            >
              <div className="max-w-[360px]">
                <h3 className="font-creato text-[22px] font-bold text-[#1c2035] mb-2">
                  Compliance made easy
                </h3>
                <p className="text-[15px] text-[#5f616c] leading-[1.45]">
                  Stay aligned with local tax laws and labor regulations through built-in compliance features.
                </p>
              </div>
              <div className="flex-shrink-0">
                <RollingButton label="Try Hirely" href="/portal/login" variant="white" withArrow />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
