'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

import AnimatedButton from '@/components/ui/AnimatedButton';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="relative z-50 flex items-center justify-between px-6 md:px-12 lg:px-20 py-3 font-sans">
        <Link href="/" className="flex items-center space-x-3">
          <span className="text-white text-xl font-bold tracking-wide">THE FUSION FUNDED</span>
        </Link>

        {/* Desktop Navigation and CTA - Right aligned */}
        <div className="hidden md:flex items-center space-x-8">
          {/* Navigation */}
          <nav className="flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-green-300 transition-colors font-medium">Home</Link>
            <Link href="/trading_rules" className="text-white hover:text-green-300 transition-colors font-medium">Trading Rules</Link>
            <Link href="/affiliate" className="text-white hover:text-green-300 transition-colors font-medium">Affiliate Program</Link>
            <Link href="/trusted_partner" className="text-white hover:text-green-300 transition-colors font-medium">Trusted Partner</Link>
            <Link href="/contact" className="text-white hover:text-green-300 transition-colors font-medium">Contact Us</Link>
          </nav>

          {/* Authentication */}
          <div className="flex items-center space-x-4">
            <AnimatedButton href="https://user.thefusionfunded.com/user/signup">
              Login / Sign Up
            </AnimatedButton>
          </div>
        </div>

        {/* Mobile Menu Button and User Button */}
        <div className="md:hidden flex items-center space-x-4">

          {/* Hamburger Menu Button */}
          <button
            onClick={toggleMenu}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-all duration-300 ease-out transform hover:scale-110"
            aria-label="Toggle menu"
          >
            <div className="transition-transform duration-400 ease-out">
              {isMenuOpen ? <X size={24} className="rotate-90 transition-transform duration-400 ease-out" /> : <Menu size={24} className="transition-transform duration-400 ease-out" />}
            </div>
          </button>
        </div>

        {/* Mobile Navigation Menu with slide-down animation */}
        <div
          className={`absolute top-full left-0 right-0 bg-black/95 backdrop-blur-sm border-t border-gray-800 md:hidden overflow-hidden transition-all duration-500 ease-out ${isMenuOpen
            ? 'max-h-[600px] opacity-100 translate-y-0'
            : 'max-h-0 opacity-0 -translate-y-2'
            }`}
        >
          <nav className={`flex flex-col px-6 py-4 space-y-4 transition-all duration-500 ease-out delay-100 ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}>
            <Link
              href="/"
              className="text-white hover:text-green-300 transition-all duration-300 ease-out font-medium py-2 transform hover:translate-x-1"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/trading_rules"
              className="text-white hover:text-green-300 transition-all duration-300 ease-out font-medium py-2 transform hover:translate-x-1"
              onClick={() => setIsMenuOpen(false)}
            >
              Trading Rules
            </Link>
            <Link
              href="/affiliate"
              className="text-white hover:text-green-300 transition-all duration-300 ease-out font-medium py-2 transform hover:translate-x-1"
              onClick={() => setIsMenuOpen(false)}
            >
              Affiliate Program
            </Link>
            <Link
              href="/trusted_partner"
              className="text-white hover:text-green-300 transition-all duration-300 ease-out font-medium py-2 transform hover:translate-x-1"
              onClick={() => setIsMenuOpen(false)}
            >
              Trusted Partner
            </Link>
            <Link
              href="/contact"
              className="text-white hover:text-green-300 transition-all duration-300 ease-out font-medium py-2 transform hover:translate-x-1"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>

            {/* Sign In Button for Mobile */}
            <div className="pt-4 border-t border-gray-800">
              <AnimatedButton
                href="https://user.thefusionfunded.com/user/signup"
                onClick={() => setIsMenuOpen(false)}
                className="w-full"
              >
                Login / Sign Up
              </AnimatedButton>
            </div>
          </nav>
        </div>
      </header>

      {/* HR Line after navbar - full width */}
      <hr className="border-gray-800 border-t w-full" />
    </>
  );
};

export default Header;
