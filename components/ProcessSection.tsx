"use client";
import React from "react";
import StyledButton from "@/components/ui/StyledButton";
import { motion } from "framer-motion";

const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="flex flex-col gap-[40px] md:gap-[58px] justify-center items-center w-full py-[60px] md:py-[98px]">
      <div className="flex flex-col gap-[24px] justify-start items-center w-full max-w-[1840px] px-[20px] md:px-[40px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <StyledButton>Our Process</StyledButton>
        </motion.div>

        <motion.div
          className="flex flex-col gap-[14px] justify-start items-center w-full md:px-[56px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-[25px] sm:text-[35px] md:text-[44px] lg:text-[49px] font-figtree font-semibold leading-[30px] sm:leading-[42px] md:leading-[50px] lg:leading-[55px] text-center text-white">
            Our Simple, Smart,
            <br />
            and Scalable Trading Process
          </span>
          <div className="flex flex-col justify-center items-center w-auto">
            <span className="text-[16px] md:text-[18px] font-figtree font-medium leading-[22px] text-center text-[#cccccc]">
              We design, develop, and implement AI-powered trading tools that
              help you trade
            </span>
            <span className="text-[16px] md:text-[18px] font-figtree font-medium leading-[22px] text-center text-[#cccccc]">
              smarter, faster, and with greater confidence
            </span>
          </div>
        </motion.div>
      </div>

      {/* Process Steps Grid */}
      <div className="w-[90%] md:w-[75%] max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[20px]">
          {/* Step 1: Smart Analyzing */}
          <motion.div
            className="flex flex-col gap-[24px] justify-start items-center bg-[#0d0d0dcc] border border-[#222222] rounded-[18px] p-[30px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col gap-[12px] justify-center items-center w-full">
              <div className="bg-[#814ac8] rounded-[6px] px-[12px] py-[6px]">
                <span className="text-[14px] font-figtree font-medium text-white">
                  Step 1
                </span>
              </div>
              <span className="text-[24px] font-figtree font-semibold text-white text-center">
                Market Analyzing
              </span>
              <span className="text-[16px] font-figtree font-medium leading-[22px] text-[#cccccc] text-center">
                We assess live market data, identify trading opportunities, and
                analyze risks using advanced AI models to maximize profitability
                and minimize losses
              </span>
            </div>

            <div className="flex flex-row gap-[20px] justify-center items-center w-full">
              {/* Radar Component */}
              <div className="flex justify-center items-center">
                <div className="relative w-[120px] h-[120px]">
                  <svg className="w-full h-full" viewBox="0 0 120 120">
                    {/* Radar circles */}
                    <circle
                      cx="60"
                      cy="60"
                      r="15"
                      fill="none"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="30"
                      fill="none"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="45"
                      fill="none"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="60"
                      fill="none"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />

                    {/* Radar lines */}
                    <line
                      x1="60"
                      y1="0"
                      x2="60"
                      y2="120"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                    <line
                      x1="0"
                      y1="60"
                      x2="120"
                      y2="60"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                    <line
                      x1="17.57"
                      y1="17.57"
                      x2="102.43"
                      y2="102.43"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                    <line
                      x1="102.43"
                      y1="17.57"
                      x2="17.57"
                      y2="102.43"
                      stroke="#814ac8"
                      strokeWidth="1"
                      opacity="0.3"
                    />

                    {/* Center dot */}
                    <circle cx="60" cy="60" r="3" fill="#814ac8" />

                    {/* Detection dots with enhanced animations */}
                    <motion.circle
                      cx="85"
                      cy="35"
                      r="2"
                      fill="#814ac8"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.2, 1, 0],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                    />
                    <motion.circle
                      cx="35"
                      cy="85"
                      r="2"
                      fill="#814ac8"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.2, 1, 0],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: 1.8 }}
                    />
                    <motion.circle
                      cx="95"
                      cy="75"
                      r="1.5"
                      fill="#df7afe"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.5, 1, 0],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: 2.5 }}
                    />
                    <motion.circle
                      cx="25"
                      cy="25"
                      r="1.5"
                      fill="#df7afe"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.5, 1, 0],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: 3.2 }}
                    />
                  </svg>
                </div>
              </div>

              {/* Market Analysis Dashboard */}
              <div className="bg-[#000000] border border-[#222222] rounded-[12px] p-[15px] flex-1">
                <div className="flex flex-col gap-[12px] justify-center items-center w-full">
                  <div className="flex flex-row justify-between items-center w-full">
                    <span className="text-[12px] font-figtree font-medium text-white">
                      Scanning Market Trends...
                    </span>
                    <motion.div
                      className="w-[8px] h-[8px] bg-green-500 rounded-full"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </div>

                  <div className="flex flex-col gap-[6px] w-full">
                    {[
                      {
                        label: "EUR/USD Analysis",
                        percentage: 92,
                        color: "bg-green-500",
                        trend: "↗",
                      },
                      {
                        label: "GBP/JPY Volatility",
                        percentage: 78,
                        color: "bg-blue-500",
                        trend: "→",
                      },
                      {
                        label: "Market Sentiment",
                        percentage: 85,
                        color: "bg-green-500",
                        trend: "↗",
                      },
                      {
                        label: "Risk Assessment",
                        percentage: 34,
                        color: "bg-orange-500",
                        trend: "↘",
                      },
                      {
                        label: "Trade Signals",
                        percentage: 89,
                        color: "bg-purple-500",
                        trend: "↗",
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex flex-col gap-[2px]"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="flex flex-row justify-between items-center">
                          <div className="flex items-center gap-[4px]">
                            <span className="text-[9px] font-figtree text-white">
                              {item.label}
                            </span>
                            <motion.span
                              className="text-[8px] text-green-400"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: index * 0.3,
                              }}
                            >
                              {item.trend}
                            </motion.span>
                          </div>
                          <span className="text-[9px] font-figtree text-[#cccccc]">
                            {item.percentage}%
                          </span>
                        </div>
                        <div className="w-full bg-[#ffffff0a] rounded-full h-[3px] overflow-hidden">
                          <motion.div
                            className={`h-[3px] rounded-full ${item.color}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.percentage}%` }}
                            transition={{
                              duration: 1.5,
                              delay: index * 0.2,
                              ease: "easeOut",
                            }}
                            viewport={{ once: true }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Live Market Pulse */}
                  <motion.div
                    className="w-full mt-[8px] p-[4px] bg-[#814ac8]/10 border border-[#814ac8]/30 rounded-[4px]"
                    animate={{
                      boxShadow: [
                        "0 0 0 0 rgba(129, 74, 200, 0.4)",
                        "0 0 0 4px rgba(129, 74, 200, 0.1)",
                        "0 0 0 0 rgba(129, 74, 200, 0)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-figtree text-white">
                        Live Market Pulse
                      </span>
                      <span className="text-[8px] font-figtree text-green-400">
                        Active
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 2: AI Development */}
          <motion.div
            className="flex flex-col gap-[24px] justify-start items-center bg-[#0d0d0dcc] border border-[#222222] rounded-[18px] p-[30px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col gap-[12px] justify-center items-center w-full">
              <div className="bg-[#814ac8] rounded-[6px] px-[12px] py-[6px]">
                <span className="text-[14px] font-figtree font-medium text-white">
                  Step 2
                </span>
              </div>
              <span className="text-[24px] font-figtree font-semibold text-white text-center">
                AI Strategy Development
              </span>
              <span className="text-[16px] font-figtree font-medium leading-[22px] text-[#cccccc] text-center">
                Our team builds intelligent trading algorithms and automation
                systems tailored to your trading style, ensuring precision and
                efficiency in every trade
              </span>
            </div>

            <div className="flex flex-row justify-center items-center w-full">
              <div className="bg-[#000000] border border-[#222222] rounded-[12px] p-[15px] w-full">
                <div className="flex flex-col gap-[8px] justify-center items-start w-full">
                  {/* Trading Algorithm Header */}
                  <div className="flex flex-row justify-between items-center w-full mb-[4px]">
                    <span className="text-[10px] font-figtree font-medium text-white">
                      TradingBot.py
                    </span>
                    <motion.div
                      className="flex items-center gap-[4px]"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="w-[4px] h-[4px] bg-green-500 rounded-full" />
                      <span className="text-[8px] font-figtree text-green-400">
                        Compiling...
                      </span>
                    </motion.div>
                  </div>

                  <div className="bg-[#1a1a1a] rounded-[6px] p-[10px] w-full relative overflow-hidden">
                    {/* Code with typing effect */}
                    <motion.pre
                      className="text-[8px] font-mono text-green-400 leading-[10px] overflow-hidden"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      {`class ForexTradingBot:
    def __init__(self, strategy):
        self.strategy = strategy
        self.risk_level = 0.02
        self.active_trades = []
    
    def analyze_market(self, pair):
        rsi = self.get_rsi(pair)
        macd = self.get_macd(pair)
        
        if rsi < 30 and macd > 0:
            return "BUY_SIGNAL"
        elif rsi > 70 and macd < 0:
            return "SELL_SIGNAL"
        return "HOLD"`}
                    </motion.pre>

                    {/* Typing cursor effect */}
                    <motion.div
                      className="absolute bottom-[12px] right-[12px] w-[1px] h-[10px] bg-green-400"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  </div>

                  {/* Action buttons with enhanced animations */}
                  <div className="flex flex-row gap-[4px] w-full">
                    <motion.div
                      className="bg-[#814ac8] rounded-[3px] p-[3px] flex-1 text-center relative overflow-hidden"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                      />
                      <span className="text-[8px] font-figtree text-white relative z-10">
                        Deploy Strategy
                      </span>
                    </motion.div>

                    <motion.div
                      className="bg-[#ffffff0a] border border-[#222222] rounded-[3px] p-[3px] flex-1 text-center"
                      whileHover={{ borderColor: "#814ac8", scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-[8px] font-figtree text-white">
                        Backtest
                      </span>
                    </motion.div>

                    <motion.div
                      className="bg-[#ffffff0a] border border-[#222222] rounded-[3px] p-[3px] flex-1 text-center"
                      whileHover={{ borderColor: "#814ac8", scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-[8px] font-figtree text-white">
                        Optimize
                      </span>
                    </motion.div>
                  </div>

                  {/* Performance metrics */}
                  <div className="flex flex-row gap-[6px] w-full mt-[4px]">
                    <motion.div
                      className="bg-[#ffffff05] rounded-[3px] p-[3px] flex-1 text-center"
                      initial={{ y: 10, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-[7px] font-figtree text-green-400">
                        95% Success Rate
                      </span>
                    </motion.div>
                    <motion.div
                      className="bg-[#ffffff05] rounded-[3px] p-[3px] flex-1 text-center"
                      initial={{ y: 10, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-[7px] font-figtree text-blue-400">
                        2.3 Profit Factor
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 3: Seamless Integration */}
          <motion.div
            className="flex flex-col gap-[24px] justify-start items-center bg-[#0d0d0dcc] border border-[#222222] rounded-[18px] p-[30px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col gap-[12px] justify-center items-center w-full">
              <div className="bg-[#814ac8] rounded-[6px] px-[12px] py-[6px]">
                <span className="text-[14px] font-figtree font-medium text-white">
                  Step 3
                </span>
              </div>
              <span className="text-[24px] font-figtree font-semibold text-white text-center">
                Seamless Integration
              </span>
              <span className="text-[16px] font-figtree font-medium leading-[22px] text-[#cccccc] text-center">
                We integrate AI-driven trading systems directly into your Forex
                trading platforms, ensuring smooth execution and minimal
                disruption to your existing workflow
              </span>
            </div>

            <div className="flex flex-row justify-center items-center w-full">
              <div className="bg-[#000000] border border-[#222222] rounded-[12px] p-[15px] w-full">
                <div className="flex flex-col gap-[15px] justify-center items-center w-full">
                  <div className="flex flex-row gap-[15px] justify-between items-center w-full">
                    <motion.div
                      className="flex justify-center items-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-[32px] h-[32px] flex items-center justify-center">
                        {/* AnimatedCircles without container bounds */}
                        <div className="relative w-[32px] h-[32px] flex items-center justify-center ml-10">
                          <div
                            className="absolute top-1/2 left-1/2 flex items-center justify-center overflow-hidden opacity-60 blur-[10px] pointer-events-none z-0"
                            style={{
                              transform: "translate(-50%, -50%) scale(0.16)",
                              width: "min-content",
                              height: "min-content",
                              gap: "10px",
                              padding: 0,
                            }}
                          >
                            {/* Big Circle */}
                            <div
                              className="relative w-[406px] h-[406px] overflow-hidden animate-spin-slow"
                              style={{
                                background:
                                  "linear-gradient(229deg, #df7afe 13%, rgba(201, 110, 240, 0) 35.0235827429153%, rgba(164, 92, 219, 0) 64.17244225559735%, rgb(129, 74, 200) 88%)",
                                borderRadius: "363px",
                                aspectRatio: "1 / 1",
                                willChange: "transform",
                              }}
                            />

                            {/* Small Circle */}
                            <div
                              className="absolute top-1/2 left-1/2 w-[300px] h-[300px] overflow-hidden z-10 animate-spin-reverse-centered"
                              style={{
                                background:
                                  "linear-gradient(141deg, #df7afe 13%, rgba(201, 110, 240, 0) 35.0235827429153%, rgba(164, 92, 219, 0) 64.17244225559735%, rgb(129, 74, 200) 88%)",
                                borderRadius: "363px",
                                aspectRatio: "1 / 1",
                                transform: "translate(-50%, -50%)",
                                willChange: "transform",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex flex-col items-center flex-1 px-[8px]"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div
                        className="relative w-full h-[2px] rounded-full overflow-hidden"
                        // style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                      >
                        <motion.div
                          className="absolute top-0 left-20 w-[300px] h-full rounded-full translate-x-10"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(129, 74, 200, 0.1) 0%, rgba(129, 74, 200, 0.6) 87.8378%, rgba(221, 121, 253, 0.6) 99.6672%, rgba(223, 122, 254, 0.6) 100%)",
                          }}
                          initial={{ opacity: 0, x: "-60px" }}
                          whileInView={{ opacity: 1, x: "calc(50% + 0px)" }}
                          transition={{
                            duration: 1.5,
                            delay: 0.8,
                            ease: "easeInOut",
                          }}
                          viewport={{ once: true }}
                        />
                      </div>
                      <motion.span
                        className="text-[6px] font-figtree text-[#cccccc] mt-[2px]"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                      >
                        Data Flow
                      </motion.span>
                    </motion.div>

                    <motion.div
                      className="flex flex-col gap-[2px] justify-start items-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-[32px] h-[32px] bg-[#ffffff19] border border-[#222222] rounded-[4px] flex items-center justify-center">
                        <span className="text-[8px] font-figtree text-white">
                          MT4
                        </span>
                      </div>
                      <span className="text-[8px] font-figtree text-white">
                        Platform
                      </span>
                    </motion.div>
                  </div>

                  <motion.div
                    className="bg-[#ffffff0a] border border-[#222222] rounded-[4px] p-[6px] w-full"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex flex-row justify-between items-center">
                      <span className="text-[8px] font-figtree text-white">
                        API Connection
                      </span>
                      <motion.span
                        className="text-[8px] font-figtree text-green-400"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        0.2ms latency
                      </motion.span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 4: Continuous Optimization */}
          <motion.div
            className="flex flex-col gap-[24px] justify-start items-center bg-[#0d0d0dcc] border border-[#222222] rounded-[18px] p-[30px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col gap-[12px] justify-center items-center w-full">
              <div className="bg-[#814ac8] rounded-[6px] px-[12px] py-[6px]">
                <span className="text-[14px] font-figtree font-medium text-white">
                  Step 4
                </span>
              </div>
              <span className="text-[24px] font-figtree font-semibold text-white text-center">
                Continuous Optimization
              </span>
              <span className="text-[16px] font-figtree font-medium leading-[22px] text-[#cccccc] text-center">
                We continuously monitor market trends, analyze trading
                performance, and optimize AI strategies to maximize
                profitability and minimize risks for long-term success
              </span>
            </div>

            <div className="flex flex-row justify-center items-center w-full">
              <div className="bg-[#000000] border border-[#222222] rounded-[12px] p-[15px] w-full">
                <div className="flex flex-col gap-[8px] justify-center items-center w-full">
                  <div className="flex flex-col gap-[4px] w-full">
                    <motion.div
                      className="bg-[#ffffff0a] border border-[#222222] rounded-[4px] p-[6px]"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex flex-row justify-between items-center">
                        <span className="text-[8px] font-figtree text-white">
                          Trading Algorithm
                        </span>
                        <motion.span
                          className="text-[8px] font-figtree text-green-400"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: 0.2,
                          }}
                        >
                          +32% ROI
                        </motion.span>
                      </div>
                    </motion.div>

                    <motion.div
                      className="bg-[#ffffff0a] border border-[#222222] rounded-[4px] p-[6px]"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex flex-row justify-between items-center">
                        <span className="text-[8px] font-figtree text-white">
                          Risk Management
                        </span>
                        <motion.span
                          className="text-[8px] font-figtree text-orange-400"
                          animate={{ opacity: [0.7, 1, 0.7] }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: 0.5,
                          }}
                        >
                          Adjusting parameters..
                        </motion.span>
                      </div>
                    </motion.div>

                    <motion.div
                      className="bg-[#ffffff0a] border border-[#222222] rounded-[4px] p-[6px]"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex flex-row justify-between items-center">
                        <span className="text-[8px] font-figtree text-white">
                          Market Analysis
                        </span>
                        <span className="text-[8px] font-figtree text-green-400">
                          99.8% Uptime
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="flex flex-row gap-[4px] w-full">
                    <motion.div
                      className="bg-[#814ac8] rounded-[3px] p-[3px] flex-1 text-center relative overflow-hidden"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                      />
                      <span className="text-[8px] font-figtree text-white relative z-10">
                        Optimize Strategy
                      </span>
                    </motion.div>
                    <motion.div
                      className="bg-[#ffffff0a] border border-[#222222] rounded-[3px] p-[3px] flex-1 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      viewport={{ once: true }}
                      whileHover={{ borderColor: "#814ac8", scale: 1.02 }}
                    >
                      <span className="text-[8px] font-figtree text-white">
                        Monitor Trades
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
