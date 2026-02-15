'use client';
import React, { useState } from 'react';
import StyledButton from '@/components/ui/StyledButton';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
}

const FAQSection: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      id: '1',
      question: 'How can AI trading help me?',
      answer: 'AI trading analyzes market data in real-time, removes emotional decisions, and executes trades with precision. It helps identify profitable opportunities, manage risks automatically, and maximize returns — all while saving you time.',
      isOpen: false
    },
    {
      id: '2',
      question: 'Is AI trading difficult to set up?',
      answer: 'Not at all! Our system is designed for quick integration with your trading accounts. You don\'t need coding skills — we provide a simple interface, full training, and ongoing support to get you started easily.',
      isOpen: false
    },
    {
      id: '3',
      question: 'What markets can benefit from AI trading?',
      answer: 'AI trading works across Forex, Stocks, Crypto, and Commodities. Whether you\'re a day trader, swing trader, or long-term investor, AI helps you make smarter, data-backed trading decisions.',
      isOpen: false
    },
    {
      id: '4',
      question: 'Do I need trading experience to use AI trading?',
      answer: 'No prior experience is required. Our AI tools are built to be beginner-friendly while still powerful enough for professionals. With built-in risk management, alerts, and automation, both new and experienced traders can benefit.',
      isOpen: false
    }
  ]);

  const toggleFAQ = (id: string) => {
    setFaqs(faqs.map(faq => 
      faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq
    ));
  };

  return (
    <section className="flex flex-col gap-[30px] md:gap-[58px] justify-center items-center w-full py-[50px] md:py-[100px] relative overflow-hidden">
      <div className="flex flex-col gap-[16px] md:gap-[24px] justify-start items-center w-full max-w-[1840px] px-[20px] md:px-[40px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <StyledButton>FAQs</StyledButton>
        </motion.div>
        
        <motion.div 
          className="flex flex-col gap-[8px] md:gap-[14px] justify-start items-center w-full px-[16px] md:px-[56px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-[20px] sm:text-[28px] md:text-[38px] lg:text-[49px] font-figtree font-semibold leading-[24px] sm:leading-[32px] md:leading-[44px] lg:leading-[60px] text-center text-white">
            We&apos;ve Got the Answers<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>You&apos;re Looking For
          </span>
          <div className="flex flex-row justify-center items-center w-auto px-[16px] md:px-[56px]">
            <span className="text-[14px] md:text-[18px] font-figtree font-medium leading-[18px] md:leading-[22px] text-center text-[#cccccc] self-end">Quick answers to your AI trading questions.</span>
          </div>
        </motion.div>
      </div>

      {/* FAQ List */}
      <div className="flex flex-col gap-[12px] md:gap-[16px] justify-start items-center w-full max-w-[320px] sm:max-w-[480px] md:max-w-[600px] lg:max-w-[800px] px-[16px] md:px-[24px] relative">
        
        {/* Background SVG Elements behind FAQ boxes */}
        <div 
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            filter: 'blur(50px)',
            WebkitFilter: 'blur(50px)',
            opacity: 0.4,
            zIndex: 0
          }}
        >
          <div 
            className="w-full h-full relative"
            style={{
              imageRendering: 'pixelated',
              flexShrink: 0,
              opacity: 0.6
            }}
          >
            <svg style={{ width: '100%', height: '100%', position: 'absolute' }}>
              <defs>
                <linearGradient id="diagonalGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: 'rgb(129, 74, 200)', stopOpacity: 0.8 }} />
                  <stop offset="50%" style={{ stopColor: 'rgb(147, 51, 234)', stopOpacity: 0.6 }} />
                  <stop offset="100%" style={{ stopColor: 'rgb(168, 85, 247)', stopOpacity: 0.4 }} />
                </linearGradient>
                <g id="svg12160520360">
                  <path 
                    d="M 459 0 C 712.499 0 918 34.474 918 77 C 918 119.526 712.499 154 459 154 C 205.501 154 0 119.526 0 77 C 0 34.474 205.501 0 459 0 Z" 
                    transform="translate(6.309 102.112) rotate(-25 459 77)" 
                    fill="url(#diagonalGradient)"
                  />
                </g>
              </defs>
              {/* Main diagonal gradient from 4th box (technical knowledge) to 1st box */}
              <use href="#svg12160520360" transform="translate(-150, 240) scale(1.2, 0.8) rotate(-25)" />
            </svg>
          </div>
        </div>

        {faqs.map((faq, index) => (
          <motion.div 
            key={faq.id}
            className="w-full relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div 
              className="border border-solid rounded-[6px] w-full overflow-hidden relative"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderBottomWidth: '1px',
                borderLeftWidth: '1px',
                borderRightWidth: '1px',
                borderTopWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'rgb(34, 34, 34)',
                width: '100%',
                borderRadius: '6px'
              }}
              tabIndex={0}
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="flex flex-row justify-between items-start w-full px-[16px] md:px-[20px] py-[16px] md:py-[20px] hover:bg-[#ffffff05] transition-colors duration-200"
              >
                <div className="flex flex-col justify-start flex-1 min-w-0">
                  <span 
                    className="text-[14px] md:text-[16px] font-figtree font-medium leading-[18px] md:leading-[20px] text-left pr-4 text-white break-words"
                  >
                    {faq.question}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: faq.isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-2"
                >
                  <ChevronDown 
                    size={16} 
                    className="text-white"
                  />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {faq.isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-[16px] md:px-[20px] pb-[14px] md:pb-[18px] border-t border-[#222222]">
                      <p className="text-[12px] md:text-[14px] font-figtree font-medium leading-[18px] md:leading-[20px] text-[#cccccc] mt-[10px] md:mt-[12px] break-words">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
