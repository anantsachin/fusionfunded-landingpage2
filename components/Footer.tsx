'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

// Newsletter Form component with loading state
const NewsletterForm: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Subscription submitted for:', email);
      setIsLoading(false);
      setEmail('');
      // You could add success message or toast notification here
    }, 2000);
  };

  return (
    <form className="flex max-w-md w-full relative" onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="name@email.com"
        className="w-full bg-[rgba(13,13,13,0.8)] text-white border border-[#222222] rounded-lg py-[12px] md:py-[15px] px-[12px] md:px-[15px] font-figtree font-medium text-[14px] md:text-[16px] focus:outline-none"
        style={{
          paddingRight: '90px',
          WebkitAppearance: 'none', // Remove default webkit styles
          WebkitTextFillColor: 'white', // Force text color
          boxShadow: 'none', // Remove any box shadow that might add background
          opacity: 1 // Ensure full opacity
        }}
        autoComplete="off" // Disable browser autocomplete dropdown
        spellCheck="false" // Disable spell check which can cause styling issues
        data-1p-ignore="true" // Ignore 1Password autofill which can cause styling issues
      />
      <div className="absolute top-[4px] md:top-[5px] right-[4px] md:right-[5px] bottom-[4px] md:bottom-[5px]">
        <button
          type="submit"
          disabled={isLoading}
          className="w-[80px] md:w-[100px] h-full cursor-pointer py-0 px-[10px] md:px-[15px] rounded-[3px] bg-[#22c55e] text-white font-figtree font-medium text-[14px] md:text-[16px] border-none relative overflow-hidden hover:bg-[#16a34a] transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin h-4 w-4 md:h-5 md:w-5 text-white " xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          ) : (
            "Subscribe"
          )}
        </button>
      </div>
    </form>
  );
};

const Footer: React.FC = () => {
  const footerLinks = {
    'Useful Links': [
      { name: 'Home', href: '/' },
      { name: 'Trading Rules', href: '/trading_rules' },
      { name: 'Affiliate Program', href: '/affiliate' },
      { name: 'Contact Us', href: '/contact' }
    ],
    Socials: [
      { name: 'Instagram', href: 'https://instagram.com/thefusionfunded' },
      { name: 'Facebook', href: 'https://facebook.com/thefusionfunded' },
      { name: 'Telegram', href: 'https://t.me/thefusionfunded' },
      { name: 'Twitter', href: 'https://x.com/thefusionfunded' }
    ]
  };

  return (
    <footer
      className="w-full relative overflow-hidden border-t-2 border-[#222222]"
      style={{
        background: 'radial-gradient(50% 50% at 50% 3.4%, rgba(34, 197, 94, 0.3) 0%, rgba(171, 171, 171, 0) 100%)'
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Left Section - Logo and Newsletter */}
          <motion.div
            className="space-y-6 md:space-y-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Logo and Tagline */}
            <div className="space-y-3 md:space-y-4">
              <Link href="/" className="flex items-center gap-2 md:gap-3">
                <span className="text-white text-[24px] md:text-[30px] font-bold tracking-[-0.06em] font-figtree">THE FUSION FUNDED</span>
              </Link>
              <p className="text-gray-300 text-[16px] md:text-lg leading-relaxed max-w-md font-figtree">
                At The Fusion Funded, we empower traders to unlock their full potential in the financial markets. As a premier proprietary trading firm, we provide skilled traders with the capital they need to excel.
              </p>
            </div>

            {/* Newsletter Section */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-white text-[16px] md:text-[18px] font-medium font-figtree">Join our newsletter</h3>
              <NewsletterForm />
            </div>
          </motion.div>

          {/* Right Section - Links */}
          <motion.div
            className="grid grid-cols-2 gap-4 md:gap-6 lg:gap-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-3 md:space-y-4">
                <h4 className="text-white text-[14px] md:text-[16px] lg:text-[18px] font-medium font-figtree tracking-[-0.02em] leading-[1.5em]">
                  {category}
                </h4>
                <ul className="space-y-2 md:space-y-3">
                  {links.map((link, index) => (
                    <li key={index}>
                      {/* Use Link for internal pages, anchor for external links and hash links */}
                      {link.href.startsWith('http') || link.href.startsWith('#') ? (
                        <a
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-gray-300 hover:text-white transition-colors duration-200 text-[12px] md:text-[14px] lg:text-[16px] font-figtree"
                          onClick={(e) => {
                            if (link.href.startsWith('#')) {
                              e.preventDefault();
                              const element = document.querySelector(link.href);
                              if (element) {
                                element.scrollIntoView({ behavior: 'smooth' });
                              }
                            }
                          }}
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-gray-300 hover:text-white transition-colors duration-200 text-[12px] md:text-[14px] lg:text-[16px] font-figtree"
                        >
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
