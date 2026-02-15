'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import AnimatedButton from '@/components/ui/AnimatedButton';

const ComparisonSection: React.FC = () => {
    const features = [
        {
            name: 'Profit Split',
            us: 'Up to 90%',
            others: '80%',
            highlight: true
        },
        {
            name: 'Payout Frequency',
            us: 'On Demand',
            others: 'Monthly',
            highlight: true
        },
        {
            name: 'Evaluation Phase',
            us: '1 & 2 Steps',
            others: '2 Steps',
            highlight: true
        },
        {
            name: 'News Trading',
            us: 'Allowed',
            others: 'Restricted',
            highlight: true
        },
        {
            name: 'Weekend Holding',
            us: 'Allowed',
            others: 'Restricted',
            highlight: true
        },
        {
            name: 'Leverage',
            us: 'Up to 1:100',
            others: '1:30',
            highlight: true
        },
        {
            name: 'Daily Drawdown',
            us: '4%',
            others: '3-4%',
            highlight: false
        }
    ];

    return (
        <section className="flex flex-col gap-[40px] md:gap-[58px] justify-center items-center w-full py-[60px] md:py-[100px] bg-[#0d0d0d]">
            <div className="flex flex-col gap-[24px] justify-start items-center w-full max-w-[1240px] px-[20px] md:px-[40px]">
                <motion.div
                    className="flex flex-col gap-[14px] justify-start items-center w-full"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="text-[25px] sm:text-[35px] md:text-[44px] lg:text-[49px] font-figtree font-semibold leading-[30px] sm:leading-[42px] md:leading-[50px] lg:leading-[55px] text-center text-white">
                        Why We Are Better
                    </span>
                    <p className="text-[16px] md:text-[18px] font-figtree font-medium text-center text-[#cccccc]">
                        See how The Fusion Funded compares to other prop firms.
                    </p>
                </motion.div>

                <motion.div
                    className="w-full mt-[20px] overflow-hidden border border-[#222222] rounded-[12px] bg-[#0a0a0a]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <div className="grid grid-cols-3 w-full">
                        {/* Header Row */}
                        <div className="p-4 md:p-6 border-b border-[#222222] bg-[#111111]">
                            <span className="text-gray-400 font-figtree font-bold text-sm md:text-lg">Feature</span>
                        </div>
                        <div className="p-4 md:p-6 border-b border-[#222222] bg-green-900/10 border-l border-r border-[#222222] border-r-[#222222] text-center relative">
                            <span className="text-green-400 font-figtree font-extrabold text-sm md:text-xl uppercase tracking-wider">The Fusion Funded</span>
                        </div>
                        <div className="p-4 md:p-6 border-b border-[#222222] bg-[#111111] text-center">
                            <span className="text-gray-400 font-figtree font-bold text-sm md:text-lg">Others</span>
                        </div>

                        {/* Feature Rows */}
                        {features.map((feature, index) => (
                            <React.Fragment key={index}>
                                <div className="p-4 md:p-6 border-b border-[#222222] flex items-center">
                                    <span className="text-white font-figtree font-medium text-xs md:text-base">{feature.name}</span>
                                </div>
                                <div className="p-4 md:p-6 border-b border-[#222222] border-l border-r border-[#222222] bg-green-900/5 flex flex-col items-center justify-center text-center">
                                    <div className="flex items-center gap-2">
                                        {feature.highlight && <Check size={18} className="text-green-400 hidden sm:block" />}
                                        <span className="text-white font-figtree font-bold text-xs md:text-lg">{feature.us}</span>
                                    </div>
                                </div>
                                <div className="p-4 md:p-6 border-b border-[#222222] flex flex-col items-center justify-center text-center">
                                    <div className="flex items-center gap-2">
                                        {feature.highlight && <X size={18} className="text-red-400 hidden sm:block" />}
                                        <span className="text-gray-400 font-figtree font-medium text-xs md:text-base">{feature.others}</span>
                                    </div>
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="mt-[40px]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <AnimatedButton
                        href="https://user.thefusionfunded.com/user/signup"
                        variant="primary"
                        className="px-8 py-4 text-lg"
                    >
                        Get Funded Now
                    </AnimatedButton>
                </motion.div>
            </div>
        </section>
    );
};

export default ComparisonSection;
