import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import CopilotContent from '@/components/ai-copilot/CopilotContent';
import MovingStarsBackground from '@/components/ui/MovingStarsBackground';
import InternalHeader from '@/components/dashboard/InternalHeader';

export const metadata = {
  title: 'AI Copilot | TheNexalyze',
  description: 'Advanced AI trading assistant and risk management.',
};

export default async function CopilotPage() {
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
      <InternalHeader currentPage="ai-copilot" />

      {/* Main content */}
      <div className="relative z-10">
        <main className="w-full px-4 sm:px-6 lg:px-8 py-8">
          <CopilotContent />
        </main>
      </div>
    </div>
  );
}
