'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import AnimatedButton from '@/components/ui/AnimatedButton';

const CTASection: React.FC = () => {
  return (
    <section className="flex flex-col gap-[30px] md:gap-[58px] justify-center items-center w-full py-[50px] md:py-[100px] px-[16px] md:px-[40px]">
      <div className="flex flex-col gap-[20px] md:gap-[40px] justify-center items-center w-full max-w-[1000px]">
        <motion.div
          className="flex flex-col gap-[20px] md:gap-[24px] justify-center items-center rounded-[12px] py-[40px] md:py-[60px] lg:py-[80px] px-[20px] md:px-[30px] w-full"
          style={{
            background: 'linear-gradient(149deg, rgba(34,197,94,.4) 0%, rgba(13, 13, 13, .8) 28.999999999999996%, rgba(13, 13, 13, .8) 74%, rgba(34,197,94,.4) 100%)',
            maxWidth: '850px',
            minHeight: '250px'
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex flex-row justify-start items-center w-full px-[16px] md:px-[32px] lg:px-[56px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-[20px] sm:text-[28px] md:text-[38px] lg:text-[44px] xl:text-[49px] font-figtree font-semibold leading-[24px] sm:leading-[32px] md:leading-[44px] lg:leading-[50px] xl:leading-[55px] text-center text-white mx-auto">
              About Our Company
            </span>
          </motion.div>

          <motion.div
            className="flex flex-row justify-center items-center w-full px-[16px] md:px-[32px] lg:px-[56px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className="text-[14px] md:text-[16px] lg:text-[18px] font-figtree font-medium leading-[20px] md:leading-[24px] lg:leading-[28px] text-center text-[#cccccc] self-end max-w-[700px]">
              At The Fusion Funded, we empower traders to unlock their full potential in the financial markets. As a premier proprietary trading firm, we provide skilled traders with the capital they need to excel. Our mission is to create a dynamic trading environment where talent meets opportunity.
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <AnimatedButton
              href="https://wa.me/message/M3FHBYUPELBIJ1"
              rightIcon={
                <MessageCircle
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              }
            >
              Need Help?
            </AnimatedButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
