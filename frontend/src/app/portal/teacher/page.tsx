'use client';

import React from 'react';
import PortalNavbar from '@/components/portal/PortalNavbar';
import PortalGuard from '@/components/portal/PortalGuard';
import VoiceInterface from '@/components/portal/VoiceInterface';

const teacherPrompts = [
  'Generate a 5-question multiple choice quiz on React hooks.',
  'Create a rubric for grading student algorithms and data structures projects.',
  'Draft a 45-minute lesson plan introducing relational databases and SQL.',
  'Suggest 3 hands-on classroom activities to teach asynchronous JavaScript.',
];

export default function TeacherPortalPage() {
  return (
    <PortalGuard
      allowedRoles={['TEACHER']}
      requiredPermission="ai:chat"
      loadingLabel="Loading teacher session..."
      fallbackRoleToSwitch="TEACHER"
    >
      <div className="min-h-screen bg-neutral-100/50 flex flex-col">
        <PortalNavbar />
        <main className="flex-1">
          <VoiceInterface
            roleContext="TEACHER"
            title="Teacher AI Assistant"
            description="Speak or type to generate curriculum, draft assessments, and plan lessons. All activity is logged for administrative governance."
            suggestedPrompts={teacherPrompts}
          />
        </main>
      </div>
    </PortalGuard>
  );
}
