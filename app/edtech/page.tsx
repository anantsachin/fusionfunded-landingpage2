'use client';

import React, { useState, Suspense } from 'react';
import Image from 'next/image';
import Navigation from '@/components/edtech/Navigation';
import BlogView from '@/components/edtech/BlogView';
import { AppRoute, BlogPost, TraderProfile } from '@/lib/edtech/types';
import { TRADERS, CURATED_VIDEOS } from '@/lib/edtech/constants';
import { enhancePrompt, generateBlogPost } from '@/lib/edtech/geminiService';
import { Search, ArrowRight, Loader2, PlayCircle, X, Users, Zap, Clock, BookOpen, Video } from 'lucide-react';

const LiveMentor = React.lazy(() => import('@/components/edtech/LiveMentor'));

export default function Home() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);

  const [rawQuery, setRawQuery] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);

  const [currentBlog, setCurrentBlog] = useState<BlogPost | null>(null);
  const [isGeneratingBlog, setIsGeneratingBlog] = useState(false);

  const [selectedTrader, setSelectedTrader] = useState<TraderProfile | null>(null);

  const handleEnhance = async () => {
    if (!rawQuery) return;
    setIsEnhancing(true);
    try {
      const refined = await enhancePrompt(rawQuery);
      setEnhancedPrompt(refined);
    } catch (e) {
      console.error(e);
      alert('Error enhancing prompt.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleCreateBlog = async () => {
    const promptToUse = enhancedPrompt || rawQuery;
    if (!promptToUse) return;

    setIsGeneratingBlog(true);
    setCurrentRoute(AppRoute.BLOG_GENERATOR);

    try {
      const blog = await generateBlogPost(promptToUse);
      setCurrentBlog(blog);
    } catch (e) {
      console.error(e);
      alert('Error generating blog post.');
    } finally {
      setIsGeneratingBlog(false);
    }
  };

  const handleTraderClick = (trader: TraderProfile) => {
    setSelectedTrader(trader);
  };

  const renderHome = () => (
    <div className="w-full max-w-4xl mx-auto pt-12 animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-16">
        <p className="text-accent text-sm mb-3">AI-Powered Learning</p>
        <h1 className="text-4xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
          Master the <span className="text-accent">Markets</span>
        </h1>
        <p className="text-neutral-400 text-lg max-w-xl mx-auto">
          Transform complex financial concepts into clear insights with AI.
        </p>
      </div>

      {/* Search */}
      <div className="mb-12 animate-slide-up">
        <div className="card p-3 sm:p-1.5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleEnhance()}
                placeholder="What do you want to learn? E.g., How does options pricing work?"
                className="w-full bg-secondary text-white pl-12 pr-4 py-4 rounded-lg border border-transparent focus:border-border text-sm placeholder-neutral-600"
              />
            </div>
            <button
              onClick={handleEnhance}
              disabled={isEnhancing || !rawQuery}
              className="btn-primary w-full sm:w-auto px-5 py-3 rounded-md text-sm flex items-center justify-center gap-2"
            >
              {isEnhancing ? <Loader2 className="animate-spin" size={16} /> : <Zap size={16} />}
              Enhance
            </button>
          </div>
        </div>

        {/* Quick topics */}
        <div className="flex flex-wrap gap-2 mt-4 justify-start sm:justify-center">
          {['Options Trading', 'Risk Management', 'Technical Analysis', 'Portfolio Theory'].map((topic) => (
            <button
              key={topic}
              onClick={() => setRawQuery(topic)}
              className="px-3 py-1.5 rounded-md text-xs text-neutral-400 hover:text-white bg-secondary hover:bg-tertiary border border-border transition-colors"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Enhanced Result */}
      {enhancedPrompt && (
        <div className="mb-12 animate-slide-up">
          <div className="card p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-accent/20 flex items-center justify-center">
                <Zap size={16} className="text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Enhanced Prompt</p>
                <p className="text-xs text-neutral-500">Optimized for better results</p>
              </div>
            </div>

            <div className="bg-neutral-900/50 p-4 rounded-lg text-neutral-200 text-sm leading-relaxed font-mono border border-border mb-5 whitespace-pre-wrap">
              {enhancedPrompt}
            </div>

            <button
              onClick={handleCreateBlog}
              className="btn-primary w-full sm:w-auto px-6 py-3 rounded-lg text-sm flex items-center justify-center gap-2"
            >
              Generate Content
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 animate-slide-up">
        <button
          onClick={() => setCurrentRoute(AppRoute.KNOWLEDGE_LIBRARY)}
          className="card card-hover p-5 text-left group"
        >
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
            <Users size={20} className="text-accent" />
          </div>
          <h3 className="text-base font-medium text-white mb-1 group-hover:text-accent transition-colors">Legends Wiki</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Strategies from the world&apos;s greatest investors.
          </p>
          <div className="flex items-center gap-3 mt-4 text-xs text-neutral-600">
            <span>5 Legends</span>
            <span>•</span>
            <span>AI Bios</span>
          </div>
        </button>

        <button
          onClick={() => setCurrentRoute(AppRoute.VIDEO_VAULT)}
          className="card card-hover p-5 text-left group"
        >
          <div className="w-10 h-10 rounded-lg bg-accent-pink/10 flex items-center justify-center mb-4 group-hover:bg-accent-pink/20 transition-colors">
            <PlayCircle size={20} className="text-accent-pink" />
          </div>
          <h3 className="text-base font-medium text-white mb-1 group-hover:text-accent-pink transition-colors">Video Vault</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Curated video content for visual learners.
          </p>
          <div className="flex items-center gap-3 mt-4 text-xs text-neutral-600">
            <span>{CURATED_VIDEOS.length} Videos</span>
            <span>•</span>
            <span>Curated</span>
          </div>
        </button>

        <button
          onClick={() => setCurrentRoute(AppRoute.LIVE_MENTOR)}
          className="card card-hover p-5 text-left group relative"
        >
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2 py-1 rounded-full bg-secondary border border-border">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] text-neutral-400">LIVE</span>
          </div>

          <div className="w-10 h-10 rounded-lg bg-accent-light/10 flex items-center justify-center mb-4 group-hover:bg-accent-light/20 transition-colors">
            <Video size={20} className="text-accent-light" />
          </div>
          <h3 className="text-base font-medium text-white mb-1 group-hover:text-accent-light transition-colors">Live Mentor</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Real-time video with AI financial strategist.
          </p>
          <div className="flex items-center gap-3 mt-4 text-xs text-neutral-600">
            <span>Video Call</span>
            <span>•</span>
            <span>Tavus AI</span>
          </div>
        </button>
      </div>
    </div>
  );

  const renderBlogGenerator = () => (
    <div className="max-w-4xl mx-auto pt-8 animate-fade-in">
      {!currentBlog && !isGeneratingBlog && (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-5 border border-border">
            <BookOpen size={28} className="text-neutral-400" />
          </div>
          <h2 className="text-xl font-medium text-white mb-2">No Content Yet</h2>
          <p className="text-neutral-500 mb-6 text-sm">Start from Home to generate a deep-dive.</p>
          <button
            onClick={() => setCurrentRoute(AppRoute.HOME)}
            className="btn-primary px-5 py-2.5 rounded-lg text-sm"
          >
            Go to Home
          </button>
        </div>
      )}

      {isGeneratingBlog && (
        <div className="flex flex-col items-center justify-center py-24">
          <Loader2 size={32} className="text-white animate-spin mb-5" />
          <h2 className="text-xl font-medium text-white mb-2">Researching...</h2>
          <p className="text-neutral-500 text-sm">Connecting to Gemini 2.5</p>
        </div>
      )}

      {currentBlog && !isGeneratingBlog && <BlogView post={currentBlog} />}
    </div>
  );

  const renderLibrary = () => (
    <div className="max-w-5xl mx-auto pt-8 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-white mb-2">Legends of <span className="text-accent">Finance</span></h2>
        <p className="text-neutral-500 text-sm">Learn from the masters. Click to explore.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TRADERS.map((trader, index) => (
          <button
            key={trader.id}
            onClick={() => handleTraderClick(trader)}
            className="card card-hover overflow-hidden text-left animate-slide-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="h-40 overflow-hidden relative">
              <Image
                src={trader.imageUrl}
                alt={trader.name}
                fill
                className="object-cover opacity-70 hover:opacity-90 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent" />
              <div className="absolute bottom-3 left-3">
                <span className="text-[10px] px-2 py-1 rounded bg-tertiary text-neutral-300 border border-border">
                  {trader.era}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-base font-medium text-white mb-0.5">{trader.name}</h3>
              <p className="text-xs text-neutral-400 mb-2">{trader.knownFor}</p>
              <p className="text-neutral-500 text-xs line-clamp-2 italic">&quot;{trader.philosophy}&quot;</p>
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selectedTrader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="card w-full max-w-xl p-6 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setSelectedTrader(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-md bg-tertiary flex items-center justify-center text-neutral-400 hover:text-white hover:bg-surface transition-colors"
            >
              <X size={16} />
            </button>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-border">
                <Image
                  src={selectedTrader.imageUrl}
                  fill
                  className="object-cover"
                  alt={selectedTrader.name}
                />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">{selectedTrader.name}</h2>
                <p className="text-sm text-neutral-400">{selectedTrader.knownFor}</p>
                <p className="text-xs text-neutral-500 mt-1 flex items-center gap-1">
                  <Clock size={12} /> {selectedTrader.era}
                </p>
              </div>
            </div>

            <div className="bg-tertiary rounded-lg p-4 mb-5 border border-border">
              <p className="text-neutral-300 italic text-sm">&quot;{selectedTrader.philosophy}&quot;</p>
            </div>

            <div>
              <h4 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-3">Biography</h4>
              <p className="text-neutral-400 text-sm leading-relaxed whitespace-pre-wrap">
                {selectedTrader.bio}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderVideoVault = () => (
    <div className="max-w-5xl mx-auto pt-8 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-white mb-2">Video <span className="text-accent-pink">Vault</span></h2>
        <p className="text-neutral-500 text-sm">Curated content to accelerate learning.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {CURATED_VIDEOS.map((video, index) => {
          const watchUrl = video.url.includes('/embed/')
            ? video.url.replace('/embed/', '/watch?v=')
            : video.url;
          return (
            <a
              key={video.id}
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover overflow-hidden animate-slide-up block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="relative aspect-video bg-primary overflow-hidden">
                <Image
                  src={video.thumbnail}
                  fill
                  className="object-cover opacity-60 hover:opacity-80 transition-opacity"
                  alt={video.title}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <PlayCircle size={24} className="text-white" />
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] px-2 py-1 rounded bg-tertiary text-neutral-300 border border-border">
                    {video.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-base font-medium text-white mb-1">{video.title}</h3>
                <p className="text-neutral-500 text-sm">{video.description}</p>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col md:flex-row">
      <Navigation currentRoute={currentRoute} onNavigate={setCurrentRoute} />

      <main className="flex-1 w-full md:ml-56 px-4 sm:px-6 lg:px-10 pb-32 md:pb-12 overflow-x-hidden">
        <Suspense fallback={
          <div className="flex h-screen items-center justify-center">
            <Loader2 className="animate-spin text-neutral-500" size={28} />
          </div>
        }>
          {currentRoute === AppRoute.HOME && renderHome()}
          {currentRoute === AppRoute.BLOG_GENERATOR && renderBlogGenerator()}
          {currentRoute === AppRoute.KNOWLEDGE_LIBRARY && renderLibrary()}
          {currentRoute === AppRoute.VIDEO_VAULT && renderVideoVault()}
          {currentRoute === AppRoute.LIVE_MENTOR && <LiveMentor />}
        </Suspense>
      </main>
    </div>
  );
}
