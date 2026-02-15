'use client';
import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type AnimatedButtonVariant = 'primary' | 'secondary' | 'outline';

interface AnimatedButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
  disabled?: boolean;
  asLink?: boolean;
  rightIcon?: React.ReactNode;
  variant?: AnimatedButtonVariant;
  disableHoverAnimation?: boolean;
  allowBackgroundOverride?: boolean;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
  target,
  rel = target === '_blank' ? 'noopener' : undefined,
  disabled = false,
  asLink = false,
  rightIcon,
  variant = 'primary',
  disableHoverAnimation = false,
  allowBackgroundOverride = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const animationVariants: Variants = {
    visible: { opacity: 1, y: 0 },
    hidden: { opacity: 0, y: -24 },
    incoming: { opacity: 0, y: 24 }
  };

  const sharedShadow = 'shadow-[0px_0.706592px_0.706592px_-0.625px_rgba(0,0,0,0.15),0px_1.80656px_1.80656px_-1.25px_rgba(0,0,0,0.145),0px_3.62176px_3.62176px_-1.875px_rgba(0,0,0,0.137),0px_6.8656px_6.8656px_-2.5px_rgba(0,0,0,0.125),0px_13.6468px_13.6468px_-3.125px_rgba(0,0,0,0.106),0px_30px_30px_-3.75px_rgba(0,0,0,0.05)]';

  const variantStyles: Record<AnimatedButtonVariant, string> = {
    primary: allowBackgroundOverride
      ? cn('text-white border border-white/10 hover:shadow-lg', sharedShadow)
      : cn('bg-[#22c55e] hover:bg-[#16a34a] text-white border border-white/10 hover:shadow-lg', sharedShadow),
    secondary: allowBackgroundOverride
      ? cn('text-white border border-white/10 hover:shadow-lg', sharedShadow)
      : cn('bg-[#0d0d0dcc] hover:bg-[#1a1a1a] text-white border border-white/10 hover:shadow-lg', sharedShadow),
    outline: 'bg-transparent text-white border border-white/15 hover:bg-white/10 shadow-[0px_30px_30px_-3.75px_rgba(0,0,0,0.05)]'
  };

  const baseClasses = 'relative inline-flex items-center justify-center gap-[6px] px-[13px] py-[9px] rounded-[6px] text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e] focus-visible:ring-offset-2 focus-visible:ring-offset-black group';
  const stateClasses = disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer';
  const buttonClasses = cn(baseClasses, variantStyles[variant], stateClasses, className);

  const handleMouseEnter = () => {
    if (!disableHoverAnimation && !disabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (!disableHoverAnimation) {
      setIsHovered(false);
    }
  };

  const MotionContent = () => (
    <div className="relative h-[1.5em] flex items-center justify-center">
      <span className="opacity-0 select-none whitespace-nowrap">{children}</span>
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial="visible"
          animate={isHovered ? 'hidden' : 'visible'}
          variants={animationVariants}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <span className="whitespace-nowrap">{children}</span>
        </motion.div>
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial="incoming"
          animate={isHovered ? 'visible' : 'incoming'}
          variants={animationVariants}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <span className="whitespace-nowrap">{children}</span>
        </motion.div>
      </div>
    </div>
  );

  const StaticContent = () => (
    <span className="whitespace-nowrap">{children}</span>
  );

  const Content = () => (
    <div className="flex items-center justify-center gap-[6px]">
      {disableHoverAnimation ? <StaticContent /> : <MotionContent />}
      {rightIcon && <span className="flex items-center">{rightIcon}</span>}
    </div>
  );

  if (asLink || href) {
    return (
      <Link
        href={href || '#'}
        target={target}
        rel={rel}
        className={buttonClasses}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={disabled ? undefined : onClick}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
      >
        <Content />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={buttonClasses}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Content />
    </button>
  );
};

export default AnimatedButton;
