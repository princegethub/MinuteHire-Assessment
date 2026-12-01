'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Users, Briefcase, ArrowUpRight } from 'lucide-react';

const features = [
  {
    icon: Briefcase,
    title: 'Instant job board',
    description:
      "You'll have a branded job board as a centralized place to display all the open positions at your organization.",
    tag: 'Quick Setup',
  },
  {
    icon: LayoutGrid,
    title: 'Candidate relationship management',
    description:
      'As they apply, new candidates automatically show up in the Polymer applicant tracking system for efficient review and management.',
    tag: 'Automated Pipeline',
  },
  {
    icon: Users,
    title: 'Team collaboration',
    description:
      'Hiring is a team sport and Polymer is set up to support it. With no limit on your user-count, you can invite all the help you need.',
    tag: 'Unlimited Seats',
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
            Everything you need to grow your team
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600">
            Purpose-built tools to source talent, review applications seamlessly, and hire candidates in record time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group p-8 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 hover:bg-white hover:border-neutral-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-900 mb-6 shadow-xs group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-200/60 text-neutral-700 mb-3">
                    {item.tag}
                  </span>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-200/50 flex items-center gap-1.5 text-sm font-medium text-neutral-900 group-hover:text-blue-600 transition-colors">
                  <span>Learn more</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
