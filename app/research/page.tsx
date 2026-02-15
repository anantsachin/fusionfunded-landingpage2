import React from 'react';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import ResearchContent from '@/components/research/ResearchContent';
import MovingStarsBackground from '@/components/ui/MovingStarsBackground';
import InternalHeader from '@/components/dashboard/InternalHeader';

export const metadata = {
  title: 'Deep Research | TheNexalyze',
  description: 'Advanced market research and analysis terminal.',
};

export default async function ResearchPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <MovingStarsBackground />
      </div>

      {/* Modern header */}
      <InternalHeader currentPage="research" />

      {/* Main content */}
      <div className="relative z-10">
        <ResearchContent />
      </div>
    </div>
  );
}
