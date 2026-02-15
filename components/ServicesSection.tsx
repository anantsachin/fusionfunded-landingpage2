"use client";
import React from "react";
import StyledButton from "@/components/ui/StyledButton";
import { motion } from "framer-motion";
import { Monitor, Clock, HeadphonesIcon, Send } from "lucide-react";
import AnimatedButton from "@/components/ui/AnimatedButton";

const ServicesSection: React.FC = () => {
  const services = [
    {
      id: "1",
      title: "Best Trading Platforms",
      description: "Trade on MT5 Platform. The Fusion Funded traders can choose to trade MetaTrader 5 platform.",
      icon: Monitor,
    },
    {
      id: "2",
      title: "Guaranteed Payouts",
      description: "Receive your payment within 24 hours.",
      icon: Clock,
    },
    {
      id: "3",
      title: "24/7 Support",
      description: "Enjoy professional support with an average response time of just 50 seconds.",
      icon: HeadphonesIcon,
    },
  ];

  return (
    <section className="flex flex-col gap-[50px] sm:gap-[60px] md:gap-[70px] justify-center items-center w-full py-[60px] sm:py-[80px] md:py-[100px]">
      <div className="flex flex-col gap-[24px] justify-start items-center w-full max-w-[1840px] px-[20px] sm:px-[30px] md:px-[40px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <StyledButton>Features</StyledButton>
        </motion.div>

        <motion.div
          className="flex flex-col gap-[12px] justify-start items-center w-full px-[20px] sm:px-[40px] md:px-[56px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-[28px] sm:text-[35px] md:text-[44px] lg:text-[49px] font-figtree font-semibold leading-[34px] sm:leading-[42px] md:leading-[50px] lg:leading-[55px] text-center text-white max-w-4xl">
            Trade With The Most Trusted Prop Firm
          </h2>
          <p className="text-[14px] sm:text-[17px] lg:text-[18px] font-figtree font-medium leading-[18px] sm:leading-[21px] lg:leading-[22px] text-center text-[#cccccc] max-w-3xl">
            Experience the best in proprietary trading with industry-leading platforms, fast payouts, and dedicated support.
          </p>
        </motion.div>
      </div>

      {/* Services Grid */}
      <div className="flex flex-col justify-start items-center w-full max-w-[1200px] px-[20px] sm:px-[30px] lg:px-[40px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] sm:gap-[24px] w-full">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="flex flex-col gap-[16px] justify-start items-center w-full border border-[#222222] rounded-[12px] p-[24px] sm:p-[28px] lg:p-[32px] relative overflow-hidden bg-[rgba(13,13,13,0.8)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <div className="w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] relative flex items-center justify-center flex-shrink-0 bg-green-600/20 rounded-lg">
                <service.icon size={32} className="text-green-400" />
              </div>
              <div className="flex flex-col gap-[8px] w-full">
                <h3 className="text-[20px] sm:text-[22px] md:text-[24px] font-figtree font-semibold leading-[24px] sm:leading-[26px] md:leading-[28px] text-white text-center">
                  {service.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-figtree font-medium leading-[20px] sm:leading-[22px] text-[#cccccc] text-center">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Telegram CTA */}
        <motion.div
          className="mt-[40px] sm:mt-[50px] flex flex-col items-center gap-[16px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <AnimatedButton
            href="https://t.me/+NDcyEQGwbcozNDk1"
            target="_blank"
            className="group px-8 py-4"
            rightIcon={
              <Send
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 flex-shrink-0 text-white"
                strokeWidth={2}
              />
            }
          >
            JOIN TELEGRAM COMMUNITY
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
