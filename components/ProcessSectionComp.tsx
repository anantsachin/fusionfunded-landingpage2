"use client";
import React from "react";
import { motion } from "framer-motion";

const ProcessSectionComp: React.FC = () => {
  const integrationIcons = [
    { name: "Slack", opacity: 0.9 },
    { name: "ChatGPT", opacity: 0.9 },
    { name: "Gmail", opacity: 0.9 },
    { name: "Discord", opacity: 1 },
    { name: "Framer", opacity: 0.9 },
  ];

  return (
    <motion.div
      className="flex flex-col gap-[24px] justify-start items-center bg-[#0d0d0dcc] border border-[#222222] rounded-[18px] p-[30px]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-col gap-[12px] justify-center items-center w-full">
        <div className="bg-[#814ac8] rounded-[6px] px-[12px] py-[6px]">
          <span className="text-[14px] font-medium text-white">Step 3</span>
        </div>
        <span className="text-[24px] font-semibold text-white text-center">
          Seamless Integration
        </span>
        <span className="text-[16px] font-medium leading-[22px] text-[#cccccc] text-center">
          We smoothly integrate AI solutions into your existing infrastructure
          with minimal disruption.
        </span>
      </div>

      <div className="flex flex-row justify-center items-center w-full">
        <div className="bg-[#000000] border border-[#222222] rounded-[12px] p-[15px] w-full">
          <div className="flex flex-col gap-[15px] justify-center items-center w-full">
            <div className="flex flex-row gap-[15px] justify-between items-center w-full">
              {/* Solution Orb */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-[50px] h-[50px] bg-[#0d0d0dcc] border border-[#222222] rounded-[5px] flex items-center justify-center overflow-hidden">
                  {/* Animated Orb */}
                  <div className="relative w-[40px] h-[40px] flex items-center justify-center">
                    <div className="absolute inset-0 opacity-60 blur-[1px]">
                      {/* Large Circle */}
                      <motion.div
                        className="absolute top-1/2 left-1/2 w-[30px] h-[30px] rounded-full"
                        style={{
                          background:
                            "linear-gradient(141deg, rgb(223, 122, 254) 13%, rgba(201, 110, 240, 0) 35.0235827429153%, rgba(164, 92, 219, 0) 64.17244225559735%, rgb(129, 74, 200) 88%)",
                          transform: "translate(-50%, -50%)",
                        }}
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      {/* Small Circle */}
                      <motion.div
                        className="absolute top-1/2 left-1/2 w-[20px] h-[20px] rounded-full"
                        style={{
                          background:
                            "linear-gradient(141deg, rgb(223, 122, 254) 13%, rgba(201, 110, 240, 0) 35.0235827429153%, rgba(164, 92, 219, 0) 64.17244225559735%, rgb(129, 74, 200) 88%)",
                          transform: "translate(-50%, -50%)",
                        }}
                        animate={{ rotate: -360 }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </div>
                  </div>
                </div>
                <span className="text-[8px] font-medium text-white">
                  Our solution
                </span>
              </div>

              {/* Pulse Connection */}
              <div className="flex flex-col items-center flex-1 px-[8px] relative">
                {/* Base connection line */}
                <div className="w-full h-[2px] bg-gradient-to-r from-[#814ac8]/20 via-[#814ac8]/40 to-[#814ac8]/20 rounded-full mb-[4px]" />
                
                {/* Animated pulse waves */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {[0, 1, 2].map((index) => (
                    <motion.div
                      key={index}
                      className="absolute w-[8px] h-[8px] rounded-full"
                      style={{
                        background: "radial-gradient(circle, rgba(223, 122, 254, 0.8) 0%, rgba(129, 74, 200, 0.6) 50%, transparent 70%)",
                        boxShadow: "0 0 12px rgba(223, 122, 254, 0.6), 0 0 24px rgba(129, 74, 200, 0.4)",
                      }}
                      animate={{
                        x: ["-50px", "50px"],
                        scale: [0.5, 1.2, 0.5],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.4,
                      }}
                    />
                  ))}
                </div>

                {/* Continuous glow effect */}
                <motion.div
                  className="absolute top-1/2 left-1/2 w-[60px] h-[1px] rounded-full"
                  style={{
                    background: "linear-gradient(90deg, transparent 0%, rgba(223, 122, 254, 0.4) 50%, transparent 100%)",
                    transform: "translate(-50%, -50%)",
                  }}
                  animate={{
                    scaleX: [0.5, 1.5, 0.5],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <span className="text-[6px] text-[#cccccc] mt-[6px] relative z-10">
                  Integration
                </span>
              </div>

              {/* Integration Stack */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-[50px] h-[60px] bg-[#0d0d0dcc] border border-[#222222] rounded-[5px] overflow-hidden">
                  {/* Scrolling Integration Icons */}
                  <div className="absolute inset-0 flex flex-col items-center">
                    <motion.div
                      className="flex flex-col items-center gap-2 py-2"
                      animate={{ y: [-60, -300] }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      {/* Duplicate the icons for seamless loop */}
                      {[
                        ...integrationIcons,
                        ...integrationIcons,
                        ...integrationIcons,
                      ].map((icon, index) => (
                        <div
                          key={`${icon.name}-${index}`}
                          className="w-[24px] h-[24px] bg-white/10 rounded flex items-center justify-center flex-shrink-0"
                          style={{ opacity: icon.opacity }}
                        >
                          <span className="text-[8px] font-bold text-white">
                            {icon.name.charAt(0)}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  </div>

                  {/* Gradient Overlays */}
                  <div className="absolute top-0 left-0 right-0 h-[15px] bg-gradient-to-b from-[#0d0d0dcc] to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 h-[15px] bg-gradient-to-t from-[#0d0d0dcc] to-transparent pointer-events-none" />
                </div>
                <span className="text-[8px] font-medium text-white">
                  Your stack
                </span>
              </div>
            </div>

            <div className="bg-[#ffffff0a] border border-[#222222] rounded-[4px] p-[6px] w-full">
              <div className="flex flex-row justify-between items-center">
                <span className="text-[8px] text-white">
                  Integration Status
                </span>
                <span className="text-[8px] text-green-400">Complete</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProcessSectionComp;
