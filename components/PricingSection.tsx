'use client';
import React from 'react';
import AnimatedButton from '@/components/ui/AnimatedButton';
import { motion } from 'framer-motion';
import { Check, Shield, Zap, TrendingUp, Percent } from 'lucide-react';

const PricingSection: React.FC = () => {
  const plans = [
    {
      id: 'fusion-pro',
      name: 'Fusion Pro',
      icon: Zap,
      description: 'The fast track to funding with a single phase challenge.',
      features: [
        '1 Step Challenge',
        'Profit Target: 10%',
        'Max Drawdown: 6% (Trailing)',
        'Daily Drawdown: 4%',
        'Leverage: 1:50',
        'Account Sizes: $5K - $50K'
      ],
      highlight: false
    },
    {
      id: 'fusion-plus',
      name: 'Fusion+',
      icon: Shield,
      description: 'Traditional two-phase challenge for disciplined traders.',
      features: [
        '2 Step Challenge',
        'Profit Targets: 8% / 5%',
        'Max Drawdown: 8% (Static)',
        'Daily Drawdown: 4%',
        'Leverage: 1:100',
        'Account Sizes: $5K - $250K'
      ],
      highlight: true
    },
    {
      id: 'hft',
      name: 'HFT',
      icon: TrendingUp,
      description: 'High Frequency Trading allowed for algorithmic traders.',
      features: [
        'HFT/Touch Acceptance: YES',
        'Profit Target: 8% / 5%',
        'Max Drawdown: 8% (Static)',
        'Daily Drawdown: 4%',
        'Leverage: 1:100',
        'Account Sizes: $5K - $200K'
      ],
      highlight: false
    },
    {
      id: 'one-percent',
      name: '1% Account',
      icon: Percent,
      description: 'Steadier growth path with lower targets.',
      features: [
        'Profit Target: 8%',
        'Max Drawdown: 8% (Static)',
        'Daily Drawdown: 4%',
        'Leverage: 1:30',
        'No Time Limit',
        'Account Sizes: $50K - $200K'
      ],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="flex flex-col gap-[40px] md:gap-[58px] justify-center items-center w-full py-[60px] md:py-[100px]">
      <div className="flex flex-col gap-[24px] justify-start items-center w-full max-w-[1840px] px-[20px] md:px-[40px]">
        <motion.div
          className="flex flex-col gap-[14px] justify-start items-center w-full md:px-[56px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-[25px] sm:text-[35px] md:text-[44px] lg:text-[49px] font-figtree font-semibold leading-[30px] sm:leading-[42px] md:leading-[50px] lg:leading-[55px] text-center text-white">
            Choose Your Challenge
          </span>
          <div className="flex flex-row justify-center items-center w-auto px-[18px]">
            <span className="text-[16px] md:text-[18px] font-figtree font-medium leading-[22px] text-center text-[#cccccc] self-end max-w-2xl">
              Select the program that fits your trading style. All plans come with our premium trading conditions and reliable payouts.
            </span>
          </div>
        </motion.div>
      </div>

      <div className="flex flex-col justify-start items-center w-full max-w-[1840px] px-[20px] md:px-[40px]">
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[20px] w-full justify-center max-w-[1400px]">
          {plans.map((plan, index) => {
            return (
              <motion.div
                key={plan.id}
                className={`flex flex-col gap-[24px] justify-between items-center w-full min-h-[450px] border border-[#222222] rounded-[12px] p-[24px] relative overflow-hidden transition-all duration-300 hover:border-green-500/50 ${plan.highlight ? 'bg-[#222222]/50' : 'bg-black/40'
                  }`}
                style={{
                  background: plan.highlight
                    ? 'radial-gradient(circle at center top, rgba(34, 197, 94, 0.15) 0%, rgba(13, 13, 13, 0.8) 100%)'
                    : undefined
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col gap-[16px] justify-start items-center w-full relative z-10">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-2">
                    <plan.icon size={24} className="text-green-400" />
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <h3 className="text-[24px] font-figtree font-bold leading-[29px] text-white text-center">{plan.name}</h3>
                    <p className="text-[14px] font-figtree font-medium text-center text-[#cccccc] min-h-[40px]">
                      {plan.description}
                    </p>
                  </div>

                  <div className="w-full h-[1px] bg-[#333333] my-2"></div>

                  <div className="flex flex-col gap-[12px] justify-start items-start w-full">
                    <span className="text-[14px] font-figtree font-semibold uppercase tracking-wider text-green-500/80">Features</span>
                    <div className="flex flex-col gap-[10px] justify-start items-start w-full">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex flex-row gap-[10px] justify-start items-start w-full">
                          <Check size={16} className="text-green-400 mt-[2px] flex-shrink-0" />
                          <span className="text-[14px] font-figtree font-medium leading-[20px] text-[#e0e0e0]">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <AnimatedButton
                  href="https://user.thefusionfunded.com/user/signup"
                  className="w-full relative z-10 mt-4"
                  variant={plan.highlight ? 'primary' : 'outline'}
                >
                  Start Challenge
                </AnimatedButton>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
