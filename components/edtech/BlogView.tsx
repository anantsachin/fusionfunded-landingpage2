'use client';

import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import { BlogPost } from '@/lib/edtech/types';
import { Volume2, Video, ExternalLink, Loader2, Settings2, Play, Pause } from 'lucide-react';
import { generateSpeech } from '@/lib/edtech/geminiService';

const MotionVideo = lazy(() => import('./MotionVideo'));

interface BlogViewProps {
  post: BlogPost;
}

const BlogView: React.FC<BlogViewProps> = ({ post }) => {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('Kore');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioUrl]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [audioUrl]);

  const formatTime = (value: number) => {
    if (!value || Number.isNaN(value)) return '0:00';
    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60)
      .toString()
      .padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  const handleGenerateAudio = async () => {
    setIsGeneratingAudio(true);
    try {
      const textToSpeak = `${post.title}. ${post.content.substring(0, 3000)}`; 
      const url = await generateSpeech(textToSpeak, selectedVoice);
      if (url) {
        setAudioUrl(url);
        setTimeout(() => {
           if(audioRef.current) {
             audioRef.current.play();
             setIsPlaying(true);
           }
        }, 100);
      }
    } catch (e) {
      console.error(e);
      alert("Failed to generate audio.");
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  return (
    <>
      <div className="card p-6 md:p-8 max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-white mb-4">{post.title}</h1>
          
          {/* Action Bar */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center p-3 bg-neutral-900 rounded-lg border border-neutral-800">
            
            {!audioUrl ? (
              <div className="flex flex-col gap-2 w-full sm:flex-row sm:items-center md:w-auto">
                <select 
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  className="bg-neutral-800 text-xs text-white p-2 rounded border border-neutral-700 outline-none focus:border-neutral-500 w-full sm:w-auto"
                >
                  <option value="Kore">Kore</option>
                  <option value="Puck">Puck</option>
                  <option value="Fenrir">Fenrir</option>
                  <option value="Zephyr">Zephyr</option>
                </select>
                <button 
                  onClick={handleGenerateAudio}
                  disabled={isGeneratingAudio}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-xs font-medium transition-colors disabled:opacity-50 border border-neutral-700 w-full sm:w-auto"
                >
                  {isGeneratingAudio ? <Loader2 className="animate-spin" size={14} /> : <Volume2 size={14} />}
                  Audio
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 flex-1 w-full">
                <audio
                  ref={audioRef}
                  src={audioUrl || undefined}
                  className="hidden"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 bg-gradient-to-r from-neutral-900 to-neutral-800 border border-neutral-700 rounded-xl px-4 py-3">
                  <button
                    onClick={() => {
                      if (!audioRef.current) return;
                      if (isPlaying) {
                        audioRef.current.pause();
                      } else {
                        audioRef.current.play();
                      }
                    }}
                    className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white hover:bg-accent/80 transition-colors"
                    aria-label={isPlaying ? 'Pause audio narration' : 'Play audio narration'}
                  >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                  <div className="flex-1 w-full">
                    <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
                      <span className="uppercase tracking-wide text-neutral-500">Narrated audio</span>
                      <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={duration || 1}
                      value={Math.min(currentTime, duration || 0)}
                      onChange={(e) => {
                        const newTime = Number(e.target.value);
                        if (audioRef.current && !Number.isNaN(newTime)) {
                          audioRef.current.currentTime = newTime;
                          setCurrentTime(newTime);
                        }
                      }}
                      className="w-full bg-neutral-800 rounded-full h-1.5 cursor-pointer"
                      style={{ accentColor: 'hsl(271, 91%, 65%)' }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2 bg-neutral-900 rounded-lg px-3 py-1.5 border border-neutral-800">
                    <Settings2 size={12} className="text-neutral-500" />
                    <span className="text-xs text-neutral-500">Speed</span>
                    {[1, 1.5, 2].map(speed => (
                      <button
                        key={speed}
                        onClick={() => setPlaybackSpeed(speed)}
                        className={`text-xs px-1.5 py-0.5 rounded ${playbackSpeed === speed ? 'bg-accent/20 text-white' : 'text-neutral-500 hover:text-neutral-200'}`}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      if (audioRef.current) {
                        audioRef.current.currentTime = 0;
                        audioRef.current.pause();
                        setIsPlaying(false);
                        setCurrentTime(0);
                      }
                    }}
                    className="text-xs text-neutral-500 hover:text-neutral-200 transition-colors"
                  >
                    Reset audio
                  </button>
                </div>
              </div>
            )}

            <button 
              onClick={() => setShowVideoPlayer(true)}
              className="flex items-center gap-2 px-3 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-xs font-medium transition-colors w-full md:w-auto md:ml-auto justify-center"
            >
              <Video size={14} />
              Visual Summary
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="text-neutral-400 text-sm leading-relaxed">
          {post.content.split('\n').map((line, i) => {
              const cleanLine = line.trim();
              if (!cleanLine) return <br key={i} />;
              
              if (cleanLine.startsWith('# ')) 
                return <h2 key={i} className="text-lg font-semibold text-white mt-6 mb-3">{cleanLine.replace('# ', '')}</h2>;
              
              if (cleanLine.startsWith('## ')) 
                return <h3 key={i} className="text-base font-medium text-neutral-200 mt-4 mb-2">{cleanLine.replace('## ', '')}</h3>;
              
              if (cleanLine.startsWith('- ') || cleanLine.startsWith('* ')) {
                  const content = cleanLine.substring(2);
                  const parts = content.split('**');
                  return (
                    <div key={i} className="flex gap-2 mb-2">
                      <span className="text-neutral-600 mt-0.5">•</span>
                      <p>
                        {parts.map((part, idx) => 
                          idx % 2 === 1 ? <strong key={idx} className="text-white font-medium">{part}</strong> : <span key={idx}>{part}</span>
                        )}
                      </p>
                    </div>
                  );
              }

              return <p key={i} className="mb-3">{cleanLine}</p>;
          })}
        </div>

        {post.sources && post.sources.length > 0 && (
          <div className="mt-8 pt-4 border-t border-neutral-800">
            <h3 className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-2">Sources</h3>
            <div className="flex flex-wrap gap-2">
              {post.sources.map((source, idx) => (
                <a 
                  key={idx}
                  href={source.uri}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs text-neutral-400 hover:text-accent-light bg-neutral-800 px-2 py-1 rounded border border-neutral-700 hover:border-accent/30 transition-colors"
                >
                  {source.title} <ExternalLink size={10} />
                </a>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map(tag => (
            <span key={tag} className="text-xs bg-accent/10 text-accent-light px-2 py-0.5 rounded border border-accent/20">#{tag}</span>
          ))}
        </div>
      </div>

      {showVideoPlayer && (
        <Suspense fallback={
          <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-white" size={48} />
              <p className="text-neutral-400">Loading Visual Summary...</p>
            </div>
          </div>
        }>
          <MotionVideo post={post} onClose={() => setShowVideoPlayer(false)} />
        </Suspense>
      )}
    </>
  );
};

export default BlogView;