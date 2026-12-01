'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface RollingButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'lime' | 'white' | 'navy';
  withArrow?: boolean;
  className?: string;
}

export default function RollingButton({
  label,
  href,
  onClick,
  variant = 'navy',
  withArrow = false,
  className = '',
}: RollingButtonProps) {
  const variantClasses = {
    lime: 'bg-[#a4ff79] text-[#1c2035] hover:bg-[#95f568] border-0',
    white:
      'bg-white text-[#1c2035] border border-[#f3f3f7] shadow-[0_14px_20px_0_rgba(28,32,53,0.06)] hover:bg-[#fafafa]',
    navy: 'bg-[#1c2035] text-white hover:bg-[#252a45] border-0',
  };

  const inner = (
    <span className="inline-flex items-center justify-center gap-2">
      <span className="relative inline-block overflow-hidden h-[20px] leading-[20px]">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="block absolute left-0 top-full w-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
        >
          {label}
        </span>
      </span>
      {withArrow && (
        <span className="relative inline-flex items-center justify-center w-4 h-4 overflow-hidden">
          <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5" />
          <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
        </span>
      )}
    </span>
  );

  const baseClass = `group inline-flex items-center justify-center rounded-[10px] px-4 py-[11px] text-[14px] font-medium tracking-normal leading-[1.4] transition-colors cursor-pointer select-none ${variantClasses[variant]} ${className}`;

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a href={href} className={baseClass}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {inner}
    </button>
  );
}
