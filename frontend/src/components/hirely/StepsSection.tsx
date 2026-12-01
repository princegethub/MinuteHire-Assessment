'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, FileEdit, Globe, Share2, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Sign up',
    description: "Polymer is an applicant tracking system that's simple to start and easy to master.",
    icon: UserPlus,
  },
  {
    step: '02',
    title: 'Create',
    description: 'Create your first job post. All that is required is a title and description.',
    icon: FileEdit,
  },
  {
    step: '03',
    title: 'Publish',
    description: 'Click publish to start your subscription and take your job post public.',
    icon: Globe,
  },
  {
    step: '04',
    title: 'Share',
    description: 'Share your job post with the world and watch the applications come in.',
    icon: Share2,
  },
];

export default function StepsSection() {
  return (
    <section id="steps" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
            Get to hiring in minutes
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600">
            No annoying sales calls. No jumping through hoops. Polymer is designed for quick setup with minimal configuration.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl border border-neutral-200/90 bg-neutral-50/50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-900 shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-mono font-semibold text-neutral-400">
                      {st.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {st.title}
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {st.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action CTAs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#join-waitlist"
            className="px-6 py-3 rounded-full text-sm font-medium text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-sm active:scale-95"
          >
            Join waitlist now
          </a>
          <a
            href="#book-demo"
            className="px-6 py-3 rounded-full text-sm font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-all flex items-center gap-2"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
