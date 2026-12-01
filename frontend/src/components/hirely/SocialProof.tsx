'use client';

import React from 'react';
import Image from 'next/image';

const logos = [
  { name: 'Helium', src: 'https://framerusercontent.com/images/3So2Ql3Qxc24E86wfyMap56zw.svg' },
  { name: 'Filebase', src: 'https://framerusercontent.com/images/rs6R34E9yR3CS3pBYAeLwHiQt4.svg' },
  { name: 'Helio', src: 'https://framerusercontent.com/images/jUbYq75z65eP07DtT6T2Yvk59oI.svg' },
  { name: 'Tixel', src: 'https://framerusercontent.com/images/xtAv48SqtQvnaJep7CNkM419Ck.svg' },
  { name: 'Campfire', src: 'https://framerusercontent.com/images/w01g0uyUTgKae8O1kGSx7yLRs.svg' },
  { name: 'Cala', src: 'https://framerusercontent.com/images/ln9nWSldoX79NdAH3nvnWQO7rDY.svg' },
  { name: 'Eeetwell', src: 'https://framerusercontent.com/images/8BZkWKhSj93mrc5PxnuZXi6q5wg.svg' },
  { name: 'Makelog', src: 'https://framerusercontent.com/images/NXRLQXZTZuo2C6mEA7U1XNDlgU.svg' },
  { name: 'Pirate Wires', src: 'https://framerusercontent.com/images/uK965o7ph5GY1iZ9mUyWlgTbQoA.svg' },
  { name: 'Leland', src: 'https://framerusercontent.com/images/woaAEyj5gnfNV1yEtchuMQP2Czw.svg' },
];

export default function SocialProof() {
  return (
    <section className="py-16 md:py-24 border-y border-neutral-100 bg-neutral-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Title */}
        <h2 className="text-sm font-semibold tracking-wider uppercase text-neutral-500 mb-8">
          Helping to grow the next generation of companies
        </h2>

        {/* Logo Marquee */}
        <div className="relative w-full overflow-hidden mask-fade">
          <div className="animate-marquee flex items-center gap-12 sm:gap-16 opacity-70 hover:opacity-100 transition-opacity">
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="flex-shrink-0 flex items-center justify-center grayscale hover:grayscale-0 transition-all">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={110}
                  height={32}
                  className="h-7 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Featured Testimonial Card */}
        <div className="mt-16 max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-2xl border border-neutral-200/80 shadow-sm text-left">
          <p className="text-xl sm:text-2xl font-medium text-neutral-900 leading-snug">
            &ldquo;Simply amazing and incredibly easy to use! It can be customized perfectly to fit our hiring workflow and needs.&rdquo;
          </p>

          <div className="mt-6 flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-neutral-200">
              <Image
                src="https://framerusercontent.com/images/l1liVgYodqPVV5B9fuc7R6xXw.png?scale-down-to=512"
                alt="David Reynolds"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-semibold text-neutral-900 text-sm sm:text-base">
                David Reynolds
              </div>
              <div className="text-neutral-500 text-xs sm:text-sm">
                CEO of <span className="font-medium text-neutral-700">VentureSphere</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
