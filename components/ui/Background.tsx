'use client'

import React, { useEffect, useState } from 'react';

interface Star {
  id: number;
  size: number;
  startX: number;
  startY: number;
  duration: number;
  delay: number;
}

const Background: React.FC = () => {
  const [stars, setStars] = useState<Star[]>([]);
  // Removed staticStars state as we don't want stars in other sections

  useEffect(() => {
    // Generate animated stars after component mounts
    const generateStars = () => {
      const newStars: Star[] = [];
      for (let i = 0; i < 80; i++) {
        newStars.push({
          id: i,
          size: Math.random() * 3 + 1,
          startX: Math.random() * window.innerWidth,
          startY: Math.random() * window.innerHeight,
          duration: Math.random() * 15 + 8,
          delay: Math.random() * 8,
        });
      }
      setStars(newStars);
    };


    generateStars();
    // Static stars generation removed

    // Regenerate stars when window is resized
    const handleResize = () => {
      generateStars();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* Animated stars moving towards center */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full opacity-70 animate-star-move"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${star.startX}px`,
              top: `${star.startY}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              '--start-x': `${star.startX}px`,
              '--start-y': `${star.startY}px`,
            } as React.CSSProperties & { '--start-x': string; '--start-y': string }}
          />
        ))}
      </div>

      {/* Subtle purple glow around center */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-400/8 rounded-full blur-2xl"></div>

      {/* Additional depth layers */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20"></div>
    </div>
  );
};

export default Background;
