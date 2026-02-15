"use client";

import React from "react";

interface AnimatedCirclesProps {
  offsetY?: string;
}

const AnimatedCircles: React.FC<AnimatedCirclesProps> = ({ offsetY = '-50%' }) => {
  return (
    <>
      {/* Main container - matches .framer-v5tokv */}
      <div
        className="absolute top-1/2 left-1/2 flex items-center justify-center overflow-hidden opacity-60 blur-[5px] pointer-events-none z-0"
        style={{
          transform: `translate(-50%, ${offsetY})`,
          width: "min-content",
          height: "min-content",
          gap: "10px",
          padding: 0,
        }}
      >
        {/* Big Circle - matches .framer-q5ecxp */}
        <div
          className="relative w-[406px] h-[406px] overflow-hidden animate-spin-slow"
          style={{
            background:
              "linear-gradient(229deg, #86efac 13%, rgba(134, 239, 172, 0) 35.0235827429153%, rgba(74, 222, 128, 0) 64.17244225559735%, rgb(34, 197, 94) 88%)",
            borderRadius: "363px",
            aspectRatio: "1 / 1",
            willChange: "transform",
          }}
        />

        {/* Small Circle - matches .framer-1mwerlq */}
        <div
          className="absolute top-1/2 left-1/2 w-[300px] h-[300px] overflow-hidden z-10 animate-spin-reverse-centered"
          style={{
            background:
              "linear-gradient(141deg, #86efac 13%, rgba(134, 239, 172, 0) 35.0235827429153%, rgba(74, 222, 128, 0) 64.17244225559735%, rgb(34, 197, 94) 88%)",
            borderRadius: "363px",
            aspectRatio: "1 / 1",
            transform: "translate(-50%, -50%)",
            willChange: "transform",
          }}
        />
      </div>
    </>
  );
};

export default AnimatedCircles;
