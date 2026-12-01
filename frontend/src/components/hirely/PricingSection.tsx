'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    priceMonthly: 49,
    priceAnnually: 39,
    description: 'Perfect for small teams and early-stage startups hiring their core squad.',
    features: [
      '1 active job post',
      'Branded career portal',
      'Up to 3 team collaborators',
      'Automated applicant emails',
      'Standard candidate CRM',
    ],
    highlighted: false,
    cta: 'Start Free Trial',
  },
  {
    name: 'Growth',
    priceMonthly: 99,
    priceAnnually: 79,
    description: 'Designed for scaling companies with active ongoing hiring pipelines.',
    features: [
      '5 active job posts',
      'Custom domain & custom branding',
      'Unlimited team members',
      'Custom pipeline stages',
      'Candidate scorecard ratings',
      'Interview scheduling sync',
    ],
    highlighted: true,
    cta: 'Get Started with Growth',
  },
  {
    name: 'Enterprise',
    priceMonthly: 199,
    priceAnnually: 159,
    description: 'Advanced governance, deep API access, and dedicated recruiting support.',
    features: [
      'Unlimited active job posts',
      'Full Developer REST API access',
      'SSO & Advanced RBAC permissions',
      'Dedicated recruitment manager',
      'Custom SLA & 24/7 priority support',
    ],
    highlighted: false,
    cta: 'Contact Sales',
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-20 md:py-32 bg-neutral-50/60 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider uppercase text-neutral-500 mb-2 block">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
            Build before you buy
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600">
            Explore our applicant tracking software, build out your job board, and invite your team. Take all the time you need to evaluate the platform.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 inline-flex items-center p-1 rounded-full bg-neutral-200/80 border border-neutral-300/50">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                !annual ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                annual ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <span>Annual billing</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                tier.highlighted
                  ? 'bg-neutral-900 text-white shadow-2xl md:-translate-y-2 border-2 border-neutral-800 relative'
                  : 'bg-white text-neutral-900 border border-neutral-200/90 shadow-sm hover:shadow-md'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-neutral-950 text-xs font-semibold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p
                  className={`mt-2 text-xs sm:text-sm ${
                    tier.highlighted ? 'text-neutral-400' : 'text-neutral-500'
                  }`}
                >
                  {tier.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">
                    ${annual ? tier.priceAnnually : tier.priceMonthly}
                  </span>
                  <span
                    className={`text-xs ${
                      tier.highlighted ? 'text-neutral-400' : 'text-neutral-500'
                    }`}
                  >
                    / month billed {annual ? 'annually' : 'monthly'}
                  </span>
                </div>

                <div
                  className={`my-6 border-t ${
                    tier.highlighted ? 'border-neutral-800' : 'border-neutral-100'
                  }`}
                />

                <ul className="space-y-3 text-xs sm:text-sm">
                  {tier.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                          tier.highlighted
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className={tier.highlighted ? 'text-neutral-300' : 'text-neutral-700'}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <button
                  className={`w-full py-2.5 rounded-full text-sm font-semibold transition-all active:scale-98 ${
                    tier.highlighted
                      ? 'bg-white text-neutral-900 hover:bg-neutral-100 shadow-md'
                      : 'bg-neutral-900 text-white hover:bg-neutral-800 shadow-xs'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Quote 2 */}
        <div className="mt-20 max-w-3xl mx-auto bg-white p-8 rounded-2xl border border-neutral-200/90 shadow-sm text-left">
          <p className="text-xl font-medium text-neutral-900 leading-snug">
            &ldquo;I can&apos;t believe how easy and fast our hiring workflow has become with this solution. It&apos;s a must-have for any team.&rdquo;
          </p>

          <div className="mt-6 flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-neutral-200">
              <Image
                src="https://framerusercontent.com/images/uJXq6i3JKsX1RnkJISVqBwZ41hg.png?scale-down-to=512"
                alt="Jessica Lee"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-semibold text-neutral-900 text-sm sm:text-base">
                Jessica Lee
              </div>
              <div className="text-neutral-500 text-xs sm:text-sm">
                Founder &amp; CEO of <span className="font-medium text-neutral-700">OptiFlow</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
