'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlogPost } from '@/lib/edtech/types';
import { X, ChevronRight, ChevronLeft, Pause, Play, Sparkles, TrendingUp, Lightbulb, Target, Zap } from 'lucide-react';

interface MotionVideoProps {
  post: BlogPost;
  onClose: () => void;
}

interface Slide {
  text: string;
  type: 'title' | 'content' | 'highlight' | 'outro';
  icon?: React.ReactNode;
}

// Floating particle component
const FloatingParticle = ({ delay, duration, size, color }: { delay: number; duration: number; size: number; color: string }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size,
      height: size,
      background: color,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }}
    animate={{
      y: [0, -100, 0],
      x: [0, Math.random() * 50 - 25, 0],
      opacity: [0, 0.8, 0],
      scale: [0.5, 1, 0.5],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

// Animated word component for typing effect
const AnimatedWord = ({ word, index, isVisible }: { word: string; index: number; isVisible: boolean }) => (
  <motion.span
    className="inline-block mr-[0.25em]"
    initial={{ opacity: 0, y: 20, rotateX: -90 }}
    animate={isVisible ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 20, rotateX: -90 }}
    transition={{
      duration: 0.4,
      delay: index * 0.08,
      ease: [0.215, 0.61, 0.355, 1],
    }}
  >
    {word}
  </motion.span>
);

// Animated line/underline component
const AnimatedLine = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"
    initial={{ scaleX: 0, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  />
);

// Glowing orb component
const GlowingOrb = ({ x, y, size, color, delay }: { x: string; y: string; size: number; color: string; delay: number }) => (
  <motion.div
    className="absolute rounded-full blur-2xl pointer-events-none"
    style={{
      width: size,
      height: size,
      background: color,
      left: x,
      top: y,
    }}
    animate={{
      scale: [1, 1.3, 1],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

// Icon selector based on content
const getIconForContent = (text: string, index: number): React.ReactNode => {
  const lowerText = text.toLowerCase();
  if (lowerText.includes('growth') || lowerText.includes('increase') || lowerText.includes('rise'))
    return <TrendingUp className="text-green-400" size={32} />;
  if (lowerText.includes('idea') || lowerText.includes('tip') || lowerText.includes('learn'))
    return <Lightbulb className="text-yellow-400" size={32} />;
  if (lowerText.includes('goal') || lowerText.includes('target') || lowerText.includes('achieve'))
    return <Target className="text-blue-400" size={32} />;
  if (lowerText.includes('fast') || lowerText.includes('quick') || lowerText.includes('instant'))
    return <Zap className="text-orange-400" size={32} />;

  // Default rotating icons
  const defaultIcons = [
    <Sparkles key="sparkles" className="text-accent" size={32} />,
    <TrendingUp key="trending" className="text-green-400" size={32} />,
    <Lightbulb key="lightbulb" className="text-yellow-400" size={32} />,
    <Target key="target" className="text-blue-400" size={32} />,
  ];
  return defaultIcons[index % defaultIcons.length];
};

const MotionVideo: React.FC<MotionVideoProps> = ({ post, onClose }) => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const SLIDE_DURATION = 4000; // 4 seconds per slide

  // Generate floating particles
  const particles = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: 4 + Math.random() * 8,
      color: i % 2 === 0 ? 'rgba(168, 85, 247, 0.6)' : 'rgba(236, 72, 153, 0.6)',
    })), []
  );

  // Parse content into enhanced slides
  useEffect(() => {
    const rawLines = post.content.split('\n');
    const newSlides: Slide[] = [];

    // Title slide
    newSlides.push({ text: post.title, type: 'title' });

    // Content slides
    let contentIndex = 0;
    rawLines.forEach(line => {
      let cleanLine = line.replace(/\*\*/g, '');
      cleanLine = cleanLine.replace(/^[\-\*]\s+/, '');
      cleanLine = cleanLine.replace(/^#+\s+/, '');
      cleanLine = cleanLine.trim();

      if (cleanLine.length > 5) {
        const isHighlight = cleanLine.length < 60;
        newSlides.push({
          text: cleanLine,
          type: isHighlight ? 'highlight' : 'content',
          icon: getIconForContent(cleanLine, contentIndex),
        });
        contentIndex++;
      }
    });

    // Outro
    newSlides.push({ text: "Powered by FinEdge AI", type: 'outro' });

    setSlides(newSlides);
  }, [post]);

  // Progress animation
  useEffect(() => {
    setProgress(0);
    if (!isPlaying) return;

    let frameId: number;
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(newProgress);

      if (newProgress < 100 && isPlaying) {
        frameId = requestAnimationFrame(updateProgress);
      }
    };

    frameId = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(frameId);
  }, [currentIndex, isPlaying]);

  // Auto-play logic
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentIndex < slides.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setIsPlaying(false);
        setProgress(100);
      }
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [isPlaying, currentIndex, slides.length]);

  const currentSlide = slides[currentIndex];
  const words = currentSlide?.text.split(' ') || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/30 to-slate-950" />

      {/* Glowing Orbs */}
      <GlowingOrb x="10%" y="20%" size={300} color="rgba(168, 85, 247, 0.15)" delay={0} />
      <GlowingOrb x="70%" y="60%" size={400} color="rgba(236, 72, 153, 0.12)" delay={2} />
      <GlowingOrb x="50%" y="10%" size={250} color="rgba(59, 130, 246, 0.1)" delay={1} />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(p => (
          <FloatingParticle key={p.id} {...p} />
        ))}
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Close Button */}
      <motion.button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white backdrop-blur-md transition-all hover:scale-110"
        whileHover={{ rotate: 90 }}
        transition={{ duration: 0.2 }}
      >
        <X size={24} />
      </motion.button>

      {/* Slide Counter */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full">
          <span className="text-white font-mono text-sm">
            {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>
        {isPlaying && (
          <motion.div
            className="flex items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-400 text-xs uppercase tracking-wider">Live</span>
          </motion.div>
        )}
      </div>

      {/* Main Video Stage */}
      <div className="w-full max-w-6xl aspect-video relative flex items-center justify-center px-8">

        {/* Animated Border Frame */}
        <motion.div
          className="absolute inset-4 rounded-3xl border border-white/10"
          animate={{
            boxShadow: [
              '0 0 20px rgba(168, 85, 247, 0.1)',
              '0 0 40px rgba(168, 85, 247, 0.2)',
              '0 0 20px rgba(168, 85, 247, 0.1)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Content Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 text-center max-w-4xl px-8"
          >
            {/* Icon Animation */}
            {currentSlide?.type !== 'title' && currentSlide?.type !== 'outro' && currentSlide?.icon && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="mb-8 flex justify-center"
              >
                <div className="p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
                  {currentSlide.icon}
                </div>
              </motion.div>
            )}

            {/* Text Content with Word Animation */}
            <div className={`${currentSlide?.type === 'title'
              ? 'text-5xl md:text-7xl font-black'
              : currentSlide?.type === 'outro'
                ? 'text-3xl md:text-4xl font-light tracking-[0.3em]'
                : currentSlide?.type === 'highlight'
                  ? 'text-3xl md:text-5xl font-bold'
                  : 'text-2xl md:text-4xl font-medium'
              }`}>
              {currentSlide?.type === 'title' ? (
                <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-pink-200 leading-tight">
                  {words.map((word, i) => (
                    <AnimatedWord key={i} word={word} index={i} isVisible={true} />
                  ))}
                </h1>
              ) : currentSlide?.type === 'outro' ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Sparkles className="inline-block text-accent mb-4" size={40} />
                  <h2 className="text-white/90">{currentSlide?.text}</h2>
                </motion.div>
              ) : (
                <p className="text-white/90 leading-relaxed">
                  {words.map((word, i) => (
                    <AnimatedWord key={i} word={word} index={i} isVisible={true} />
                  ))}
                </p>
              )}
            </div>

            {/* Animated Underline */}
            {currentSlide?.type === 'highlight' && (
              <div className="mt-8 max-w-xs mx-auto">
                <AnimatedLine delay={words.length * 0.08 + 0.3} />
              </div>
            )}

            {/* Tags Display on Title */}
            {currentSlide?.type === 'title' && post.tags.length > 0 && (
              <motion.div
                className="mt-8 flex flex-wrap justify-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                {post.tags.slice(0, 4).map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + i * 0.1 }}
                    className="px-3 py-1 text-sm bg-accent/20 text-accent-light rounded-full border border-accent/30"
                  >
                    #{tag}
                  </motion.span>
                ))}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Progress Ring */}
        <div className="absolute bottom-8 right-8">
          <svg width="50" height="50" className="transform -rotate-90">
            <circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="3"
            />
            <motion.circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={125.6}
              strokeDashoffset={125.6 - (progress / 100) * 125.6}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Bottom Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-accent via-pink-500 to-accent"
            style={{ width: `${((currentIndex + progress / 100) / slides.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Playback Controls */}
      <motion.div
        className="mt-8 flex items-center gap-6 z-30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setCurrentIndex(prev => Math.max(0, prev - 1));
            setIsPlaying(false);
          }}
          className="p-3 text-gray-400 hover:text-white transition-colors hover:bg-white/10 rounded-full disabled:opacity-30 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          disabled={currentIndex <= 0}
        >
          <ChevronLeft size={28} />
        </motion.button>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setIsPlaying(!isPlaying);
          }}
          className="bg-gradient-to-r from-accent to-pink-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-accent/30 hover:shadow-accent/50 transition-shadow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isPlaying ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" className="ml-1" />}
        </motion.button>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setCurrentIndex(prev => Math.min(slides.length - 1, prev + 1));
            setIsPlaying(false);
          }}
          className="p-3 text-gray-400 hover:text-white transition-colors hover:bg-white/10 rounded-full disabled:opacity-30 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          disabled={slides.length === 0 || currentIndex >= slides.length - 1}
        >
          <ChevronRight size={28} />
        </motion.button>
      </motion.div>

      {/* Timeline Dots */}
      <div className="mt-6 flex gap-2">
        {slides.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => {
              setCurrentIndex(i);
              setIsPlaying(false);
            }}
            className={`h-2 rounded-full transition-all ${i === currentIndex
              ? 'w-8 bg-accent'
              : i < currentIndex
                ? 'w-2 bg-accent/50'
                : 'w-2 bg-white/20'
              }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default MotionVideo;
