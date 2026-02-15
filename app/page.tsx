import HeroSection from "@/components/HeroSection";
import Background from "@/components/ui/Background";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen relative overflow-hidden flex flex-col">
      <Background />
      <div className="relative z-10 flex flex-col h-full justify-between py-3 sm:py-4">
        {/* Simple Logo Header */}
        <header className="flex items-center justify-center pt-20 sm:pt-0">
          <Link href="/" className="flex items-center">
            <span className="text-white text-lg sm:text-xl md:text-2xl font-bold tracking-wide">THE FUSION FUNDED</span>
          </Link>
        </header>

        {/* Main content */}
        <HeroSection />

        {/* Empty footer spacer for balance */}
        <div className="h-2 sm:h-4"></div>
      </div>
    </div>
  );
}
