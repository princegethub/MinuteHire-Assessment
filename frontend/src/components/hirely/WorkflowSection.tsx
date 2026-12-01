'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const workflows = [
  {
    title: 'Manage the entire hiring workflow',
    description:
      "Polymer's built with productivity at heart and is loaded with features to help you hire more effectively. It's quick to learn, fast to navigate, and empowering to use.",
    bullets: [
      'Visual drag-and-drop recruitment stages',
      'Unified inbox for candidate communications',
      'Automated email dispatch for interviews',
    ],
    image: 'https://framerusercontent.com/images/RL7K3rOC3FygLtADG9MgCzmXJQ.png',
    alt: 'Polymer candidate messaging interface',
    reverse: false,
  },
  {
    title: 'Keep track of everything',
    description:
      "A robust notification system ensures you'll never miss a thing. You'll have a clear overview of everything that happens within your hiring teams.",
    bullets: [
      'Real-time alerts on stage movements',
      'Consolidated feed of interview feedbacks',
      'Daily digest summaries directly in your inbox',
    ],
    image: 'https://framerusercontent.com/images/BVy2005OZooFDoNdByUfhfaYn5k.png',
    alt: 'Polymer notification hub',
    reverse: true,
  },
  {
    title: 'Work together',
    description:
      'Polymer is set up to allow everyone on your team to contribute to the hiring effort. With features like user roles and job assignments, you can easily divvy up the work and get everyone involved.',
    bullets: [
      'Role-based permissions (Admins, Reviewers, Members)',
      'Shared candidate notes & scorecard ratings',
      'Assign roles without seat licensing restrictions',
    ],
    image: 'https://framerusercontent.com/images/ymQAIGlfN03ovikLzMmND5KOY9A.png',
    alt: 'Polymer hiring team interface',
    reverse: false,
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflows" className="py-20 md:py-32 bg-neutral-50/70 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-36">
        {workflows.map((wf, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${
              wf.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
            } items-center gap-12 lg:gap-16`}
          >
            {/* Text description */}
            <motion.div
              initial={{ opacity: 0, x: wf.reverse ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex-1 max-w-xl text-left"
            >
              <span className="text-xs font-semibold tracking-wider uppercase text-neutral-500 mb-2 block">
                Workflow 0{idx + 1}
              </span>
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 leading-tight">
                {wf.title}
              </h3>
              <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
                {wf.description}
              </p>

              <div className="mt-6 space-y-3">
                {wf.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-3 text-sm text-neutral-700">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Visual Screenshot Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex-1 w-full"
            >
              <div className="relative rounded-2xl bg-white p-3 sm:p-4 border border-neutral-200/90 shadow-xl overflow-hidden group">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
                  <Image
                    src={wf.image}
                    alt={wf.alt}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
