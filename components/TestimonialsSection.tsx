'use client';
import React from 'react';
import Image from 'next/image';
import StyledButton from '@/components/ui/StyledButton';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'James Carter',
      role: 'Full-Time Forex Trader',
      company: '',
      content: 'AI trading has completely changed how I manage my portfolio. By removing emotional decisions and automating strategies, I\'ve achieved consistent profits and greater control over my trades.',
      avatar: '/images/img_ja6vnrdyxr6dop2.png',
      rating: 5
    },
    {
      id: '2',
      name: 'Sophia Martinez',
      role: 'Crypto & Stock Trader',
      company: '',
      content: 'With AI, I don\'t waste hours analyzing charts anymore. The system identifies high-probability setups and executes trades faster than I ever could manually.',
      avatar: '/images/img_prjvkx4ybef6ysy.png',
      rating: 5
    },
    {
      id: '3',
      name: 'David Reynolds',
      role: 'Swing & Options Trader',
      company: '',
      content: 'AI-driven signals doubled my success rate. I now enter the market at the right time with data-backed strategies that give me a real trading edge.',
      avatar: '/images/img_hdiezwzzph6mztbfyg3fs721u_jpg.png',
      rating: 5
    },
    {
      id: '4',
      name: 'Richard Wong',
      role: 'Crypto Investor & Day Trader',
      company: '',
      content: 'Risk management has improved drastically with AI tools. Instant alerts and automated stop-loss adjustments protect my capital while maximizing profitable opportunities.',
      avatar: '/images/img_ja6vnrdyxr6dop2.png',
      rating: 5
    }
  ];

  return (
    <section className="flex flex-col gap-[58px] justify-center items-center w-full py-[100px]">
      <div className="flex flex-col gap-[24px] justify-start items-center w-full max-w-[1840px] px-[40px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <StyledButton>Testimonials</StyledButton>
        </motion.div>
        
        <motion.div 
          className="flex flex-col gap-[14px] justify-start items-center w-full px-[20px] md:px-[56px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col justify-start items-center w-full relative">
            <div className="flex flex-col justify-start items-center w-full">
              <span className="text-[20px] sm:text-[28px] md:text-[38px] lg:text-[44px] xl:text-[49px] font-figtree font-semibold leading-[24px] sm:leading-[32px] md:leading-[44px] lg:leading-[52px] xl:leading-[60px] text-center text-white">AI That Assists</span>
              <span className="text-[20px] sm:text-[28px] md:text-[38px] lg:text-[44px] xl:text-[49px] font-figtree font-semibold leading-[24px] sm:leading-[32px] md:leading-[44px] lg:leading-[52px] xl:leading-[60px] text-center text-white">Trading Management</span>
            </div>
          </div>
          <div className="flex flex-row justify-center items-center w-auto px-[20px] md:px-[56px]">
            <span className="text-[14px] sm:text-[16px] md:text-[18px] font-figtree font-medium leading-[18px] sm:leading-[20px] md:leading-[22px] text-center text-[#cccccc] self-end">Real traders, real results with AI-powered trading.</span>
          </div>
        </motion.div>
      </div>

      {/* Testimonials Grid */}
      <div className="flex flex-col gap-[30px] justify-start items-center w-full px-4">
        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-[20px] w-full max-w-[1000px]"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              className="flex flex-col gap-[20px] justify-start items-start border border-[#222222] rounded-[12px] p-[16px] md:p-[24px] relative overflow-hidden w-full"
              style={{
                background: 'radial-gradient(50% 75% at 98.9% 100%, rgb(129 74 200 / 40%) 0%, rgba(13, 13, 13, 0.8) 100%)',
                maxWidth: '490px',
                height: 'auto',
                minHeight: '200px'
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              {/* Quote */}
              <div className="flex flex-col gap-[16px] w-full">
                <div className="flex flex-row gap-[4px] justify-start items-center">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={16}
                      className="text-purple-400 fill-purple-400 md:w-[18px] md:h-[18px]"
                    />
                  ))}
                </div>
                
                <p className="text-[14px] md:text-[16px] font-figtree font-medium leading-[20px] md:leading-[22px] text-white">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>
              
              {/* Author Info */}
              <div className={`flex flex-row gap-[12px] justify-start items-center w-full ${testimonial.id === '2' ? 'mt-[20px]' : ''}`}>
                <div className="w-[48px] h-[48px] rounded-full overflow-hidden">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex flex-col gap-[2px] justify-start items-start">
                  <span className="text-[14px] md:text-[16px] font-figtree font-semibold leading-[18px] md:leading-[20px] text-white">
                    {testimonial.name}
                  </span>
                  <span className="text-[12px] md:text-[14px] font-figtree font-medium leading-[16px] md:leading-[18px] text-[#cccccc]">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
