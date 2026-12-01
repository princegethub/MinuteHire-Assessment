'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-20 md:py-28 bg-white text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
          Get started with Hirely today
        </h2>

        <p className="mt-6 text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto">
          No matter what type of organization, from local brick-and-mortar shops to distributed tech startups, Hirely is the best way to grow a team.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#book-demo"
            className="px-6 py-3 rounded-full text-sm font-medium text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="px-6 py-3 rounded-full text-sm font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-all border border-neutral-200/80"
          >
            Contact us
          </a>

          <Link
            href="/portal/login"
            className="px-6 py-3 rounded-full text-sm font-medium text-neutral-900 bg-amber-50 hover:bg-amber-100 transition-all border border-amber-200/80 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Test RBAC &amp; AI Voice Portal</span>
          </Link>
        </div>

        <p className="mt-6 text-xs sm:text-sm text-neutral-500 font-normal">
          You&apos;ll have <span className="font-medium text-neutral-800">unlimited time</span> to explore Hirely and a{' '}
          <span className="font-medium text-neutral-800">14-day free trial</span> when you publish your first job.
        </p>
      </div>
    </section>
  );
}
