'use client';

import React from 'react';
import Link from 'next/link';
import { Tv, Search, Users, Activity, Video, TrendingUp, ArrowLeft } from 'lucide-react';
import { AppRoute } from '@/lib/edtech/types';

interface NavigationProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentRoute, onNavigate }) => {
  const navItems = [
    { id: AppRoute.HOME, label: 'Home', icon: <Search size={18} /> },
    { id: AppRoute.BLOG_GENERATOR, label: 'Generator', icon: <Activity size={18} /> },
    { id: AppRoute.KNOWLEDGE_LIBRARY, label: 'Legends', icon: <Users size={18} /> },
    { id: AppRoute.VIDEO_VAULT, label: 'Videos', icon: <Tv size={18} /> },
    { id: AppRoute.LIVE_MENTOR, label: 'Mentor', icon: <Video size={18} /> },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-56 bg-secondary h-screen fixed left-0 top-0 overflow-y-auto z-20 border-r border-border">
        {/* Logo */}
        <div className="p-5 border-b border-border">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <TrendingUp className="text-white" size={18} />
            </div>
            <div>
              <h1 className="text-base font-semibold text-white">FinEdge</h1>
              <p className="text-[10px] text-accent-light">AI Platform</p>
            </div>
          </div>
          <Link
            href="/"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-neutral-400 hover:text-white hover:bg-tertiary/50 transition-colors border border-border/50 hover:border-accent/30"
          >
            <ArrowLeft size={16} />
            <span>Back to Nexal</span>
          </Link>
        </div>

        {/* Nav Items */}
        <div className="flex-1 py-4 px-3 space-y-1">
          <p className="text-[10px] text-neutral-500 uppercase tracking-wider px-3 mb-3">Menu</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                currentRoute === item.id
                  ? 'bg-accent/10 text-accent'
                  : 'text-neutral-400 hover:text-white hover:bg-tertiary/50'
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 bg-secondary/95 backdrop-blur-lg z-50 border-t border-border"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.35rem)' }}
      >
        <div className="flex justify-around items-center py-2 px-2 max-w-3xl mx-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-colors ${
                currentRoute === item.id 
                  ? 'text-accent' 
                  : 'text-neutral-500'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-0.5 ${
                currentRoute === item.id ? 'bg-accent/10' : ''
              }`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
        {/* Mobile Back Button */}
        <div className="px-4 pb-2 pt-1 border-t border-border/50">
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-tertiary/50 transition-colors border border-border/50 hover:border-accent/30"
          >
            <ArrowLeft size={14} />
            <span>Back to Nexal</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navigation;