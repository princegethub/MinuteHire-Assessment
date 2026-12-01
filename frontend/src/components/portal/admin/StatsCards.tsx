'use client';

import React from 'react';
import { Activity, GraduationCap, Mic, School } from 'lucide-react';
import { ActivityStats } from '@/types/portal';

interface StatsCardsProps {
  stats: ActivityStats | null;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  if (!stats) return null;

  const voiceRatio =
    stats.totalInteractions > 0
      ? Math.round((stats.voiceInteractions / stats.totalInteractions) * 100)
      : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-2xs">
        <div className="flex items-center justify-between text-neutral-500 text-xs mb-1">
          <span>Total Interactions</span>
          <Activity className="w-4 h-4 text-neutral-400" />
        </div>
        <div className="text-2xl font-bold text-neutral-900">
          {stats.totalInteractions}
        </div>
        <div className="text-[11px] text-neutral-400 mt-1">
          Logged requests &amp; answers
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-2xs">
        <div className="flex items-center justify-between text-neutral-500 text-xs mb-1">
          <span>Voice Queries</span>
          <Mic className="w-4 h-4 text-emerald-500" />
        </div>
        <div className="text-2xl font-bold text-emerald-600">
          {stats.voiceInteractions}
        </div>
        <div className="text-[11px] text-neutral-400 mt-1">
          {voiceRatio}% of all interactions
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-2xs">
        <div className="flex items-center justify-between text-neutral-500 text-xs mb-1">
          <span>Active Students</span>
          <GraduationCap className="w-4 h-4 text-emerald-600" />
        </div>
        <div className="text-2xl font-bold text-neutral-900">
          {stats.totalStudents}
        </div>
        <div className="text-[11px] text-neutral-400 mt-1">Student accounts</div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-2xs">
        <div className="flex items-center justify-between text-neutral-500 text-xs mb-1">
          <span>Active Teachers</span>
          <School className="w-4 h-4 text-blue-600" />
        </div>
        <div className="text-2xl font-bold text-neutral-900">
          {stats.totalTeachers}
        </div>
        <div className="text-[11px] text-neutral-400 mt-1">Teacher accounts</div>
      </div>
    </div>
  );
}
