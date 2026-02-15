'use client'

import React, { useEffect, useState } from 'react';

// This component is specifically designed for use in the HeroSection
// It creates a confined star animation effect that should be contained
// within its parent container

interface Star {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  direction: number;
}

interface TwinkleStar {
  id: number;
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

// Simple seeded random function to ensure consistency
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const MovingStarsBackground: React.FC = () => {
  const [stars, setStars] = useState<Star[]>([]);
  const [twinkleStars, setTwinkleStars] = useState<TwinkleStar[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Generate moving stars with seeded randomness
    const generateStars = () => {
      const newStars: Star[] = [];
      for (let i = 0; i < 100; i++) {
        const seed = i * 1000; // Use index as seed base
        newStars.push({
          id: i,
          size: seededRandom(seed + 1) * 2 + 0.5,
          x: seededRandom(seed + 2) * 100,
          y: seededRandom(seed + 3) * 100,
          duration: seededRandom(seed + 4) * 20 + 10, // 10-30 seconds
          delay: seededRandom(seed + 5) * 10,
          direction: seededRandom(seed + 6) * 360, // Random direction in degrees
        });
      }
      setStars(newStars);
    };

    // Generate twinkling stars with seeded randomness
    const generateTwinkleStars = () => {
      const newTwinkleStars: TwinkleStar[] = [];
      for (let i = 0; i < 50; i++) {
        const seed = i * 2000; // Different seed base for twinkle stars
        newTwinkleStars.push({
          id: i,
          size: seededRandom(seed + 1) * 1.5 + 0.5,
          x: seededRandom(seed + 2) * 100,
          y: seededRandom(seed + 3) * 100,
          delay: seededRandom(seed + 4) * 3,
          duration: seededRandom(seed + 5) * 2 + 2,
        });
      }
      setTwinkleStars(newTwinkleStars);
    };

    generateStars();
    generateTwinkleStars();

    // Regenerate stars periodically for variety
    const interval = setInterval(() => {
      generateStars();
      generateTwinkleStars();
    }, 30000); // Every 30 seconds

    return () => clearInterval(interval);
  }, []);

  // Don't render anything on server side to avoid hydration mismatch
  if (!isClient) {
    return null;
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Moving stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full opacity-40 animate-float"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            '--move-x': `${Math.cos(star.direction * Math.PI / 180) * 100}px`,
            '--move-y': `${Math.sin(star.direction * Math.PI / 180) * 100}px`,
          } as React.CSSProperties & { '--move-x': string; '--move-y': string }}
        />
      ))}
      
      {/* Twinkling effect overlay */}
      <div className="absolute inset-0 opacity-20">
        {twinkleStars.map((star) => (
          <div
            key={`twinkle-${star.id}`}
            className="absolute bg-white rounded-full animate-twinkle"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${star.x}%`,
              top: `${star.y}%`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default MovingStarsBackground;