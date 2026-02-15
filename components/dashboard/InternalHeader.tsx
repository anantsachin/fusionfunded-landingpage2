'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import { Menu, X } from 'lucide-react';

interface InternalHeaderProps {
  currentPage: 'dashboard' | 'research' | 'ai-copilot';
}

const InternalHeader: React.FC<InternalHeaderProps> = ({ currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/dashboard', label: 'Dashboard', id: 'dashboard' },
    { href: '/research', label: 'Research', id: 'research' },
    { href: '/ai-copilot', label: 'AI Copilot', id: 'ai-copilot' },
  ];

  return (
    <div className="relative z-50 border-b border-gray-800/50 bg-gradient-to-r from-gray-900/80 to-gray-900/40 backdrop-blur-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-300 hover:to-purple-500 transition-all cursor-pointer">
              NEXALYZE
            </Link>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    (link.id === currentPage) 
                      ? 'text-purple-400 hover:text-purple-300' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-xs text-gray-400 text-right">
              <div>System Active</div>
              <div className="text-[10px] opacity-50">v2.0.4</div>
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-4">
              <UserButton afterSignOutUrl="/" />
              
              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-all"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className={`absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-b border-gray-800 md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <nav className="flex flex-col px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-medium transition-colors py-2 ${
                  (link.id === currentPage) 
                    ? 'text-purple-400' 
                    : 'text-gray-300'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default InternalHeader;
