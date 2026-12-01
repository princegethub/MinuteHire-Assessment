'use client';

import React from 'react';
import PortalNavbar from '@/components/portal/PortalNavbar';
import PortalGuard from '@/components/portal/PortalGuard';
import VoiceInterface from '@/components/portal/VoiceInterface';

const studentPrompts = [
  'Explain recursion with a real-world analogy.',
  'What is the difference between TCP and UDP?',
  'How does binary search work on sorted arrays?',
  'Give me 3 tips for preparing for technical interviews.',
];

export default function StudentPortalPage() {
  return (
    <PortalGuard
      allowedRoles={['STUDENT']}
      requiredPermission="ai:chat"
      loadingLabel="Loading student session..."
      fallbackRoleToSwitch="STUDENT"
    >
      <div className="min-h-screen bg-neutral-100/50 flex flex-col">
        <PortalNavbar />
        <main className="flex-1">
          <VoiceInterface
            roleContext="STUDENT"
            title="Student AI Learning Companion"
            description="Speak or type to explore complex concepts step-by-step. All voice interactions are processed via RAG + AI and saved to activity logs."
            suggestedPrompts={studentPrompts}
          />
        </main>
      </div>
    </PortalGuard>
  );
}
