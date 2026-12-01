'use client';

import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '@/components/hirely/Navbar';
import HeroSection from '@/components/hirely/HeroSection';
import BenefitsSection from '@/components/hirely/BenefitsSection';
import KeyFeaturesSection from '@/components/hirely/KeyFeaturesSection';
import TestimonialSection from '@/components/hirely/TestimonialSection';
import AppPayrollSection from '@/components/hirely/AppPayrollSection';
import BrandPartnersSection from '@/components/hirely/BrandPartnersSection';
import ExtraFeaturesSection from '@/components/hirely/ExtraFeaturesSection';
import FaqSection from '@/components/hirely/FaqSection';
import PreFooterCta from '@/components/hirely/PreFooterCta';
import Footer from '@/components/hirely/Footer';

export default function HomePage() {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1c2035] selection:bg-[#1c2035] selection:text-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BenefitsSection />
        <KeyFeaturesSection />
        <TestimonialSection />
        <AppPayrollSection />
        <BrandPartnersSection />
        <ExtraFeaturesSection />
        <FaqSection />
        <PreFooterCta />
      </main>
      <Footer />
    </div>
  );
}
