import React from 'react';
import AnimatedCircles from './ui/AnimatedCircles';

const ComingSoonHero: React.FC = () => {
  return (
    <section className="relative flex-1 flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 py-20 overflow-hidden">
      {/* Animated circles covering full background */}
      <AnimatedCircles />

      {/* Main Headline */}
      <div className="text-center max-w-5xl mx-auto mb-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight relative z-10">
          Coming Soon...
        </h1>
      </div>

      {/* Subtitle */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          We&apos;re working hard to bring you something amazing. Stay tuned for updates!
        </p>
      </div>
    </section>
  );
};

export default ComingSoonHero;