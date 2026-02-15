'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import StyledButton from '@/components/ui/StyledButton';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CaseStudiesSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideOffset, setSlideOffset] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  
  // Constants for carousel calculations
  const CARD_WIDTH = 1000;
  const GAP = 20;
  
  const caseStudies = [
    {
      id: '1',
      title: 'AI-driven trading boosted portfolio returns by 28% for FinEdge',
      description: 'FinEdge, a retail investment platform, struggled with market volatility and delayed decision-making. Our AI trading engine analyzed real-time market data, detected patterns, and executed optimized trades with precision. This helped investors maximize returns, reduce risk exposure, and trade smarter.',
      impacts: [
        '📈 28% Higher Portfolio Returns',
        '⚡ 40% Faster Trade Execution',
        '🎯 22% More Accurate Market Predictions',
        '🔒 18% Lower Risk Exposure'
      ],
      image: '/images/1.png'
    },
    {
      id: '2',
      title: 'AI-powered trading boosted returns by 25% with smarter decisions',
      description: 'TradeMax, a fintech trading platform, faced challenges with market volatility and delayed decision-making. We introduced AI-driven analytics and automated trade execution to improve accuracy, reduce risks, and maximize profits across portfolios.',
      impacts: [
        '📈 25% Higher Returns',
        '⚡ 40% Faster Trade Execution',
        '🎯 85% Accuracy in Market Predictions',
        '⏱  50+ Hours Saved in Manual Analysis'
      ],
      image: '/images/2.png'
    },
    {
      id: '3',
      title: 'AI integration helped TradeSmart increase profits by 3x with faster decisions',
      description: 'TradeSmart, a trading platform, struggled with slow market analysis and missed opportunities. Our AI trading assistant automated market research, real-time risk analysis, and trade execution—resulting in higher accuracy, quicker responses, and significantly better returns.',
      impacts: [
        '📈 3x Higher Profits',
        '⚡ 45% Faster Trade Execution',
        '🎯 90% Accuracy in Market Signals',
        '🔒 Automated Risk Management'
      ],
      image: '/images/3.png'
    },
    {
      id: '4',
      title: 'Automating 60% of trades boosted returns by 22% in 3 months',
      description: 'AlphaTrade, an investment firm, was losing opportunities due to manual trading delays and inconsistent strategies. By automating trade execution with AI-driven models and real-time market insights, they increased accuracy, reduced risks, and achieved higher profitability.',
      impacts: [
        '🤖 60% Trades Automated',
        '📈 22% Higher Portfolio Returns',
        '⚡ 50% Faster Decision-Making',
        '⏱ 80+ Analyst Hours Saved/Month'
      ],
      image: '/images/4.png'
      }
  ];

  // Initialize with the middle set to allow infinite scrolling in both directions
  useEffect(() => {
    setSlideOffset(caseStudies.length * 25); // Start at middle of large array
  }, [caseStudies.length]);

  // Create a much larger infinite array for true infinite scrolling
  const infiniteStudies = Array.from({ length: caseStudies.length * 50 }, (_, index) => {
    return caseStudies[index % caseStudies.length];
  });

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
    setSlideOffset((prev) => prev + 1);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
    setSlideOffset((prev) => prev - 1);
  };

  // Reset position when we get too far from center (invisible to user)
  useEffect(() => {
    const centerPosition = caseStudies.length * 25; // Middle of our large array
    const maxDistance = caseStudies.length * 10; // How far we allow before reset
    
    if (Math.abs(slideOffset - centerPosition) > maxDistance) {
      // Calculate the equivalent position closer to center
      const currentCaseStudyIndex = ((slideOffset % caseStudies.length) + caseStudies.length) % caseStudies.length;
      const newOffset = centerPosition + currentCaseStudyIndex;
      
      setSlideOffset(newOffset);
      setResetKey(prev => prev + 1);
    }
  }, [slideOffset, caseStudies.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    // Find the closest occurrence of this slide to current position
    const centerPosition = caseStudies.length * 25;
    setSlideOffset(centerPosition + index);
  };

  return (
    <section id="case-studies" className="flex flex-col gap-[30px] md:gap-[58px] justify-center items-center w-full py-[50px] md:py-[100px]">
      <div className="flex flex-col gap-[16px] md:gap-[24px] justify-start items-center w-full max-w-[1840px] px-[20px] md:px-[40px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <StyledButton>Case Studies</StyledButton>
        </motion.div>
        
        <motion.div 
          className="flex flex-col gap-[8px] md:gap-[14px] justify-start items-center w-full px-[16px] md:px-[56px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-[20px] sm:text-[28px] md:text-[35px] lg:text-[44px] xl:text-[49px] font-figtree font-semibold leading-[24px] sm:leading-[32px] md:leading-[42px] lg:leading-[50px] xl:leading-[55px] text-center text-white">
            See How Ai Trading<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>Can Grow Your Wealth
          </span>
          <div className="flex flex-row justify-center items-center w-auto px-[16px] md:px-[56px]">
            <span className="text-[14px] md:text-[18px] font-figtree font-medium leading-[18px] md:leading-[22px] text-center text-[#cccccc] self-end">Discover How Forex Trading Can Build Your Wealth.</span>
          </div>
        </motion.div>
      </div>

      {/* Case Studies Display */}
      <div className="w-full max-w-[1400px] px-[20px] md:px-[40px]">
        
        {/* Desktop Slider (lg and above) */}
        <div className="hidden lg:block relative overflow-hidden">
          {/* Main Content Container */}
          <div className="relative h-[500px]">
            <div className="flex items-center justify-center h-full">
              {/* Carousel Container */}
              <div className="relative w-[1000px] overflow-hidden">
                <motion.div
                  key={resetKey} // Force remount on reset to prevent animation
                  className="flex gap-[20px] cursor-grab active:cursor-grabbing"
                  animate={{ 
                    x: -(slideOffset * (CARD_WIDTH + GAP))
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 400, 
                    damping: 40,
                    mass: 0.8
                  }}
                  drag="x"
                  dragConstraints={{ left: -Infinity, right: Infinity }}
                  dragElastic={0.05}
                  onDragEnd={(event, info) => {
                    const threshold = 50;
                    if (info.offset.x > threshold) {
                      prevSlide();
                    } else if (info.offset.x < -threshold) {
                      nextSlide();
                    }
                  }}
                >
                  {infiniteStudies.map((caseStudy, index) => {
                    const isActive = index === slideOffset;
                    
                    return (
                      <motion.div
                        key={`${caseStudy.id}-${index}`}
                        className="flex-shrink-0"
                        animate={{ 
                          scale: isActive ? 1 : 0.9,
                          opacity: 1
                        }}
                        transition={{ 
                          duration: 0.4,
                          ease: "easeOut"
                        }}
                      >
                        {/* Case Study Card - Desktop */}
                        <div className="flex flex-row items-center w-[1000px] h-[500px] rounded-[16px] relative overflow-hidden">
                          
                          {/* Image Side */}
                          <div className="flex flex-col justify-center items-center w-[450px] h-[450px] p-[50px]">
                            <div className="w-[350px] h-[350px]">
                              <Image
                                src={caseStudy.image}
                                alt={`Case Study ${caseStudy.id}`}
                                width={350}
                                height={350}
                                className="w-full h-full rounded-[12px] object-cover"
                              />
                            </div>
                          </div>
                          
                          {/* Content Side */}
                          <div className="flex flex-col gap-[25px] justify-start items-start w-[500px] h-[450px] p-[30px] overflow-y-auto">
                            {/* Title */}
                            <h3 className="text-[24px] font-figtree font-semibold leading-[30px] text-white">
                              &ldquo;{caseStudy.title}&rdquo;
                            </h3>
                            
                            {/* Description */}
                            <p className="text-[14px] font-figtree font-medium leading-[20px] text-[#cccccc]">
                              {caseStudy.description}
                            </p>
                            
                            {/* Impact Section */}
                            <div className="flex flex-col gap-[15px]">
                              <span className="text-[16px] font-figtree font-semibold text-white">Impact :</span>
                              <div className="flex flex-col gap-[10px]">
                                {caseStudy.impacts.map((impact, impactIndex) => (
                                  <motion.div 
                                    key={impactIndex}
                                    className="flex items-center gap-[8px]"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: impactIndex * 0.05 }}
                                  >
                                    <span className="text-[13px] font-figtree font-medium text-white">
                                      {impact}
                                    </span>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-[-60px] top-1/2 -translate-y-1/2 w-[48px] h-[48px] rounded-full flex items-center justify-center transition-all duration-200 z-20 bg-[#814ac8] hover:bg-[#9d5fd4] cursor-pointer hover:scale-110 active:scale-95"
            >
              <ChevronLeft size={24} className="text-white" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[48px] h-[48px] rounded-full flex items-center justify-center transition-all duration-200 z-20 bg-[#814ac8] hover:bg-[#9d5fd4] cursor-pointer hover:scale-110 active:scale-95"
            >
              <ChevronRight size={24} className="text-white" />
            </button>
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center gap-[12px] mt-[40px]">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-[12px] h-[12px] rounded-full transition-all duration-200 ${
                  index === currentIndex 
                    ? 'bg-[#814ac8] scale-110' 
                    : 'bg-[#333333] hover:bg-[#555555]'
                }`}
              />
            ))}
          </div>
          
          {/* Drag to Explore Text */}
          <div className="flex items-center justify-center gap-[12px] mt-[30px]">
            <motion.div 
              className="flex items-center gap-[12px] text-[#888888]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <motion.div
                animate={{ x: [-5, 5, -5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronLeft size={16} className="text-[#888888]" />
              </motion.div>
              <span className="text-[14px] font-figtree font-medium tracking-[2px] uppercase">
                DRAG TO EXPLORE
              </span>
              <motion.div
                animate={{ x: [-5, 5, -5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronRight size={16} className="text-[#888888]" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Mobile/Tablet Stacked Cards (below lg) */}
        <div className="lg:hidden flex flex-col gap-[32px]">
          {caseStudies.map((caseStudy, index) => (
            <motion.div
              key={caseStudy.id}
              className="w-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Case Study Card - Mobile/Tablet */}
              <div className="flex flex-col bg-[#0a0a0a] border border-[#222222] rounded-[16px] overflow-hidden">
                
                {/* Image Section */}
                <div className="w-full flex justify-center p-[20px] md:p-[30px]">
                  <div className="w-full max-w-[300px] aspect-square">
                    <Image
                      src={caseStudy.image}
                      alt={`Case Study ${caseStudy.id}`}
                      width={300}
                      height={300}
                      className="w-full h-full rounded-[12px] object-cover"
                    />
                  </div>
                </div>
                
                {/* Content Section */}
                <div className="flex flex-col gap-[20px] p-[20px] md:p-[30px] pt-0">
                  {/* Title */}
                  <h3 className="text-[18px] md:text-[22px] font-figtree font-semibold leading-[24px] md:leading-[28px] text-white">
                    &ldquo;{caseStudy.title}&rdquo;
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[14px] md:text-[15px] font-figtree font-medium leading-[20px] md:leading-[22px] text-[#cccccc]">
                    {caseStudy.description}
                  </p>
                  
                  {/* Impact Section */}
                  <div className="flex flex-col gap-[15px]">
                    <span className="text-[16px] font-figtree font-semibold text-white">Impact :</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
                      {caseStudy.impacts.map((impact, impactIndex) => (
                        <motion.div 
                          key={impactIndex}
                          className="flex items-center gap-[8px]"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: impactIndex * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <span className="text-[13px] md:text-[14px] font-figtree font-medium text-white">
                            {impact}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
