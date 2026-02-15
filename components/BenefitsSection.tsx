"use client";
import React from "react";
import StyledButton from "@/components/ui/StyledButton";
import { motion } from "framer-motion";
import {
  Shield,
  Zap,
  TrendingUp,
} from "lucide-react";

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      id: "1",
      title: "Safe And Secure",
      description:
        "Experience Ultra-Fast and Secure Trade Execution with Raw Spreads and No Commissions",
      icon: Shield,
    },
    {
      id: "2",
      title: "Fast Payouts",
      description:
        "That payouts are given on a monthly basis and processing time is 24 hours. Makes Your journey more Smooth and Successful.",
      icon: Zap,
    },
    {
      id: "3",
      title: "News Trading",
      description:
        "Take advantage of high-impact news with The Fusion Funded news trading, allowing you to capitalize on significant market movements.",
      icon: TrendingUp,
    },
  ];

  return (
    <section id="benefits" className="flex flex-col gap-[40px] sm:gap-[50px] lg:gap-[58px] justify-center items-center w-full py-[60px] sm:py-[80px] lg:py-[98px]">
      <div className="flex flex-col gap-[20px] sm:gap-[22px] lg:gap-[24px] justify-start items-center w-full max-w-[1840px] px-[20px] sm:px-[30px] lg:px-[40px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <StyledButton>Key Highlights</StyledButton>
        </motion.div>

        <motion.div
          className="flex flex-col gap-[12px] sm:gap-[13px] lg:gap-[14px] justify-start items-center w-full px-[16px] sm:px-[40px] lg:px-[56px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-[28px] sm:text-[35px] md:text-[44px] lg:text-[49px] font-figtree font-semibold leading-[34px] sm:leading-[42px] md:leading-[50px] lg:leading-[55px] text-center text-white max-w-4xl">
            Trade with us
          </h2>
          <div className="flex flex-col justify-center items-center w-full max-w-3xl">
            <p className="text-[14px] sm:text-[17px] lg:text-[18px] font-figtree font-medium leading-[18px] sm:leading-[21px] lg:leading-[22px] text-center text-[#cccccc]">
              The Fusion Funded, we are more than just a prop firm — we are your partner in forex trading success. By providing funded accounts and expert support, we help you overcome financial barriers and reach your trading potential with confidence and capital.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Benefits Grid */}
      <div className="flex flex-col justify-start items-center w-full max-w-[1200px] px-[20px] sm:px-[30px] lg:px-[40px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px] sm:gap-[18px] lg:gap-[20px] w-full">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              className="flex flex-col gap-[8px] sm:gap-[9px] lg:gap-[10px] justify-start items-center w-full border border-[#222222] rounded-[8px] p-[16px] sm:p-[18px] lg:p-[20px] relative overflow-hidden"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 100%, rgba(34, 197, 94, 0.3) 0%, rgba(13, 13, 13, 0.8) 70%)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <div className="flex flex-row justify-start items-center w-full py-[4px] px-[6px] sm:px-[7px] lg:px-[8px] relative z-10">
                <div className="flex flex-row gap-[6px] sm:gap-[7px] lg:gap-[8px] justify-start items-center w-full">
                  <div className="w-[28px] h-[28px] sm:w-[31px] sm:h-[31px] lg:w-[34px] lg:h-[34px] relative flex items-center justify-center flex-shrink-0">
                    <benefit.icon size={28} className="text-green-400 sm:w-[31px] sm:h-[31px] lg:w-[34px] lg:h-[34px]" />
                  </div>
                  <h3 className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[23px] font-figtree font-medium leading-[20px] sm:leading-[22px] md:leading-[24px] lg:leading-[28px] text-white">
                    {benefit.title}
                  </h3>
                </div>
              </div>
              <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-figtree font-medium leading-[18px] sm:leading-[20px] lg:leading-[22px] text-[#cccccc] relative z-10 px-[6px] sm:px-[7px] lg:px-[8px] text-left">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
