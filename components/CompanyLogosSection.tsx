"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const CompanyLogosSection: React.FC = () => {
  // Create an array of logos that will repeat for seamless scrolling
  const logos = [
    { id: 1, name: "Logoipsum", src: "/images/logo-1.svg" },
    { id: 2, name: "Logoipsum", src: "/images/logo-2.svg" },
    { id: 3, name: "Logoipsum", src: "/images/logo-3.svg" },
    { id: 4, name: "Logoipsum", src: "/images/logo-4.svg" },
    { id: 5, name: "Logoipsum", src: "/images/logo-5.svg" },
    { id: 6, name: "Logoipsum", src: "/images/logo-6.svg" },
  ];

  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos];

  return (
    <section className="flex flex-col gap-[30px] justify-center items-center w-full py-[60px] bg-[#000000]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <span className="text-[18px] sm:text-[20px] md:text-[22px] font-figtree font-medium leading-[24px] sm:leading-[26px] md:leading-[28px] text-white">
          Over 50+ business trust us
        </span>
      </motion.div>

      {/* Marquee Container */}
      <div className="w-full overflow-hidden flex">
        <motion.div
          className="flex gap-[30px] md:gap-[60px] items-center"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
          style={{ width: "200%" }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="flex-shrink-0 flex items-center justify-center w-[140px] h-[60px] opacity-60 hover:opacity-100 transition-opacity duration-300"
            >
              <div className="w-full h-full flex items-center justify-center bg-[#ffffff08] border border-[#ffffff19] rounded-[8px] px-[20px]">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={40}
                  className="w-auto h-auto max-w-[120px] max-h-[40px] object-contain"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyLogosSection;
