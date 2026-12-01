'use client';

import React from 'react';
import Image from 'next/image';
import RollingButton from './RollingButton';

export default function PreFooterCta() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-[1310px] mx-auto px-[15px]">
        <div
          data-aos="fade-up"
          className="relative rounded-[30px] sm:rounded-[40px] overflow-hidden py-20 sm:py-[130px] px-4 sm:px-[15px] text-center "
        >
          {/* Background Graphic from hirelysaas */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <Image
              src="https://framerusercontent.com/images/OlyawsjCtkxJ3LBVqnRf2Mcn4JE.png?width=5120&height=2536"
              alt="CTA Background Pattern"
              fill
              className="object-cover object-center"
            />
          </div>

          <div className="relative z-10 max-w-[802px] mx-auto flex flex-col items-center">
            <div
              data-aos="fade-up"
              className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-[10px] bg-white border border-[#f3f3f7] text-[14px] font-medium text-[#1c2035] mb-6"
            >
              Sign up
            </div>

            <h1
              data-aos="fade-up"
              data-aos-delay="80"
              style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on' }}
              className="font-creato text-[40px] sm:text-[50px] md:text-[70px] xl:text-[86px] font-medium md:tracking-[-2.58px] leading-[1.08] text-[#1c2035]"
            >
              Start building a better workflow
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="140"
              className="mt-5 text-[16px] leading-[1.45] text-[#1c2035]/85 max-w-[380px] font-medium"
            >
              Simple payroll, integrated HR tools, and expert support, all in one place.
            </p>

            <div data-aos="fade-up" data-aos-delay="200" className="mt-8">
              <RollingButton label="Try Hirely for free" href="/portal/login" variant="white" withArrow />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
