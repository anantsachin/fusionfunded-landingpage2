'use client'

import React from 'react';

const BackgroundNoStars: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* Subtle purple glow around center */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-400/8 rounded-full blur-2xl"></div>
      
      {/* Additional depth layers */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20"></div>
    </div>
  );
};

export default BackgroundNoStars;