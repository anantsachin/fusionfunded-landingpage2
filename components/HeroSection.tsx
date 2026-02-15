import React from "react";
import { ArrowUpRight } from "lucide-react";
import AnimatedButton from "@/components/ui/AnimatedButton";
import AnimatedCircles from "./ui/AnimatedCircles";
import MovingStarsBackground from "./ui/MovingStarsBackground";
import Image from "next/image";

const certificates = [
  { src: "/images/_PASSING CERTIFICATE For Akshay - TFF.png", alt: "Certificate - Akshay" },
  { src: "/images/_PASSING CERTIFICATE For Parth - TFF.png", alt: "Certificate - Parth" },
  { src: "/images/_PASSING CERTIFICATE For Jatin - TFF.png", alt: "Certificate - Jatin" },
  { src: "/images/_PASSING CERTIFICATE For Abhay - TFF.png", alt: "Certificate - Abhay" },
  { src: "/images/_PASSING CERTIFICATE For Yuvraj - TFF.png", alt: "Certificate - Yuvraj" },
  { src: "/images/_PASSING CERTIFICATE For Uday - TFF.png", alt: "Certificate - Uday" },
];

const HeroSection: React.FC = () => {
  return (
    <section className="relative flex flex-col items-center px-3 sm:px-6 md:px-12 lg:px-20 pb-4 sm:pb-6">
      {/* Animated circles covering full background - desktop only */}
      <div className="hidden sm:block">
        <AnimatedCircles offsetY="-50%" />
      </div>

      {/* Moving stars background */}
      <MovingStarsBackground />

      {/* Content container */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-7xl mx-auto">
        {/* Main Headline */}
        <div className="text-center mb-1.5 sm:mb-3 px-2 sm:px-0">
          <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white leading-tight">
            Unlock Your Forex Trading Potential with <br className="hidden sm:block" />
            Direct Live Funded Accounts.
          </h1>
        </div>

        {/* Subtitle */}
        <div className="text-center mb-1.5 sm:mb-3 px-2 sm:px-0">
          <p className="text-[11px] sm:text-sm md:text-base leading-relaxed max-w-xs sm:max-w-lg md:max-w-2xl text-gray-300 mx-auto">
            TFF is where innovation, expertise, and partnership are the cornerstones of success.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex flex-row items-center justify-center mb-2 sm:mb-4">
          <AnimatedButton
            href="https://t.me/+mgWm8GzSMp83MDhl"
            className="group px-3 py-1.5 sm:px-6 sm:py-3 text-[10px] sm:text-sm"
            rightIcon={
              <ArrowUpRight
                className="w-2.5 h-2.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0 text-white"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            }
          >
            GET YOUR FUNDED ACCOUNT PASSED FOR FREE
          </AnimatedButton>
        </div>

        {/* Certificate Images - 2 rows of 3 */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-4 md:gap-6 w-full max-w-5xl">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="relative w-full aspect-[1.4/1] rounded-md sm:rounded-lg overflow-hidden shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
            >
              <Image
                src={cert.src}
                alt={cert.alt}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
