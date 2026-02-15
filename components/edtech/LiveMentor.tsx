'use client';

import React, { useState } from 'react';
import { Mic, MicOff, PhoneOff, Video, Loader2, AlertCircle, ExternalLink, ArrowRight } from 'lucide-react';

interface TavusConversationResponse {
  conversation_id: string;
  conversation_name: string;
  conversation_url: string;
  status: string;
  created_at: string;
}

const LiveMentor: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [conversationUrl, setConversationUrl] = useState<string | null>(null);
  const [conversationData, setConversationData] = useState<TavusConversationResponse | null>(null);

  const handleConnect = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const response = await fetch('/api/edtech/tavus/conversation', {
        method: 'POST',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create conversation');
      }

      setConversationData(data);
      setConversationUrl(data.conversation_url);
      setIsConnected(true);
    } catch (err) {
      console.error("Tavus Connection Error:", err);
      setError(err instanceof Error ? err.message : "Failed to create conversation.");
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setConversationUrl(null);
    setConversationData(null);
  };

  const toggleMic = () => {
    setIsMicMuted(!isMicMuted);
  };

  if (!isConnected) {
    return (
      <div className="w-full max-w-lg mx-auto pt-12 px-4 animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent/10 border border-accent/30 mb-4">
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            <span className="text-xs text-accent-light">Live Video</span>
          </div>
          <h1 className="text-xl font-semibold text-white mb-2">Meet Alex</h1>
          <p className="text-neutral-500 text-sm">Your AI financial strategist for live video calls</p>
        </div>

        <div className="card p-6">
          {/* Avatar Preview */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent-pink flex items-center justify-center mb-4">
              <Video size={36} className="text-white" />
            </div>
            <h2 className="text-lg font-medium text-white">Alex - Finance Strategist</h2>
            <p className="text-xs text-neutral-500 mt-1">Powered by Tavus AI</p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <div className="p-3 bg-tertiary rounded-lg border border-border">
              <p className="text-xs text-accent-light font-medium">Real-time</p>
              <p className="text-[10px] text-neutral-500 mt-0.5">Live video conversation</p>
            </div>
            <div className="p-3 bg-tertiary rounded-lg border border-border">
              <p className="text-xs text-accent-light font-medium">Expert</p>
              <p className="text-[10px] text-neutral-500 mt-0.5">Market analysis & strategies</p>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg flex items-center gap-2 text-xs mb-4">
              <AlertCircle size={14} />
              {error}
            </div>
          )}

          <button 
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full btn-primary py-3.5 rounded-lg text-sm flex items-center justify-center gap-2"
          >
            {isConnecting ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Connecting to Alex...
              </>
            ) : (
              <>
                <Video size={16} />
                Start Video Call
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </div>

        <p className="text-center text-neutral-600 text-[10px] mt-4">
          Requires camera & microphone access
        </p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 bg-primary flex flex-col">
      <div className="relative flex-1 bg-secondary flex items-center justify-center overflow-hidden">
        {conversationUrl && (
          <iframe
            src={conversationUrl}
            allow="camera; microphone; display-capture; autoplay"
            className="w-full h-full border-0"
          />
        )}

        <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-lg z-20">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-xs text-white font-medium">LIVE</span>
          <span className="text-xs text-neutral-400">• Alex</span>
        </div>

        <a 
          href={conversationUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-lg text-xs text-white hover:bg-black/80 transition-colors flex items-center gap-2 z-20"
        >
          <ExternalLink size={12} />
          Fullscreen
        </a>

        {conversationData && (
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-lg z-20">
            <p className="text-[10px] text-neutral-400">
              ID: <span className="text-neutral-300 font-mono">{conversationData.conversation_id}</span>
            </p>
          </div>
        )}
      </div>

      <div className="bg-secondary border-t border-border flex flex-wrap items-center justify-center gap-3 p-4 z-50">
        <button 
          onClick={toggleMic}
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
            isMicMuted 
              ? 'bg-red-500 text-white' 
              : 'bg-tertiary text-white hover:bg-surface border border-border'
          }`}
        >
          {isMicMuted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>

        <button 
          onClick={handleDisconnect}
          className="w-full sm:w-auto h-12 px-6 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <PhoneOff size={18} />
          End Call
        </button>
      </div>
    </div>
  );
};

export default LiveMentor;
