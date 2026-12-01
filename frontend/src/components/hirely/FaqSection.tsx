'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import RollingButton from './RollingButton';

const faqs = [
  {
    q: 'What features are included in the HR management app?',
    a: 'Our app offers employee onboarding, leave management, attendance tracking, payroll integration, performance reviews, and document storage—everything you need to streamline your HR processes.',
  },
  {
    q: 'How do I get started on Zaift?',
    a: 'Getting started is quick and effortless. Simply sign up for a free trial, invite your HR team or employees, and begin exploring our integrated tools immediately.',
  },
  {
    q: 'Is the app suitable for small and medium-sized businesses?',
    a: 'Yes, absolutely! Whether you have 5 employees or 500, Hirely scales dynamically to support your hiring, payroll, and compliance needs.',
  },
  {
    q: 'Can I integrate this app with other tools we use?',
    a: 'Yes. Hirely integrates seamlessly with major accounting software, communication platforms like Slack, and standard payroll frameworks.',
  },
  {
    q: 'How secure is our employee data on this platform?',
    a: 'Security is our highest priority. All data is encrypted in transit and at rest using bank-grade AES-256 encryption, backed by role-based permission controls.',
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-12 md:py-16 bg-white">
      <div className="max-w-[1310px] mx-auto px-[15px]">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header Column */}
          <div className="w-full lg:max-w-[522px] space-y-6">
            <h2
     
              style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on' }}
              className="font-creato text-[32px] sm:text-[36px] md:text-[50px] xl:text-[60px] font-medium md:tracking-[-1.8px] leading-[1.1] text-[#1c2035]"
            >
              Frequently asked questions
            </h2>

            <div >
              <RollingButton label="Try Hirely" href="/portal/login" variant="white" withArrow />
            </div>
          </div>

          {/* Right Accordions Column */}
          <div className="w-full lg:max-w-[630px] space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-[16px] overflow-hidden transition-colors duration-300 border ${
                    isOpen
                      ? 'bg-[#ddffcd] border-[#c4f5ad]'
                      : 'bg-[#f3f3f7] border-transparent hover:border-[#e2e4e9]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-creato text-[17px] sm:text-[18px] font-medium text-[#1c2035] transition-colors outline-none focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <span className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center flex-shrink-0 text-[#1c2035]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mx-2 mb-2 p-5 rounded-[12px] bg-white text-[15px] text-[#5f616c] leading-[1.5]">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
