'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import Map from '@/components/Map';
import AudioVideoEngine from '@/components/AudioVideoEngine';
import { Mic, MicOff, Video, VideoOff, MonitorUp, Settings, MessageSquare, Users, LogOut } from 'lucide-react';
import clsx from 'clsx';

export default function OfficeSpace() {
  const router = useRouter();
  const { currentUser, players, setCurrentUser } = useStore();

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      router.push('/');
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white selection:bg-primary/30">
      {/* Interactive Map */}
      <Map />

      {/* Logic Engine (Invisible) */}
      <AudioVideoEngine />

      {/* Top Left: Space Info */}
      <div className="absolute top-6 left-6 glass px-5 py-3 rounded-2xl flex items-center gap-4 z-50 border border-white/10 shadow-2xl">
        <div className="flex flex-col">
          <div className="text-sm font-bold text-white tracking-widest uppercase">Kumospace Clone</div>
          <div className="text-xs text-gray-400">WASD or Arrows to explore</div>
        </div>
      </div>

      {/* Top Right: User Roster & Exit */}
      <div className="absolute top-6 right-6 glass px-5 py-3 rounded-2xl flex items-center gap-6 z-50 border border-white/10 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-3 cursor-pointer hover:text-primary transition-all">
          <div className="bg-primary/20 p-2 rounded-full">
            <Users size={18} className="text-primary" />
          </div>
          <span className="text-sm font-bold">{Object.keys(players).length + 1} Online</span>
        </div>
        
        <div className="w-px h-6 bg-white/20" />

        <button 
          onClick={() => {
            setCurrentUser(null as any);
            router.push('/');
          }}
          className="flex items-center gap-2 text-gray-300 hover:text-red-400 transition-colors"
        >
          <LogOut size={18} />
          <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">Leave</span>
        </button>
      </div>

      {/* Bottom Center: Kumo-style Toolbar HUD */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 glass px-4 py-3 rounded-2xl z-50 border border-white/10 shadow-2xl backdrop-blur-xl">
        
        {/* Mic Toggle */}
        <button 
          onClick={() => setMicOn(!micOn)}
          className={clsx(
            "p-4 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg",
            micOn ? "bg-gray-800 hover:bg-gray-700 text-white" : "bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30"
          )}
        >
          {micOn ? <Mic size={22} /> : <MicOff size={22} />}
        </button>

        {/* Video Toggle */}
        <button 
          onClick={() => setVideoOn(!videoOn)}
          className={clsx(
            "p-4 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg",
            videoOn ? "bg-gray-800 hover:bg-gray-700 text-white" : "bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30"
          )}
        >
          {videoOn ? <Video size={22} /> : <VideoOff size={22} />}
        </button>

        <div className="w-px h-10 bg-white/10 mx-1" />

        <button className="p-4 rounded-xl bg-gray-800 hover:bg-gray-700 text-white transition-all shadow-lg flex items-center gap-2 tooltip-trigger">
          <MonitorUp size={20} />
          <span className="text-xs font-semibold hidden md:inline">Share</span>
        </button>
        
        <button className="p-4 rounded-xl bg-gray-800 hover:bg-gray-700 text-white transition-all shadow-lg flex items-center gap-2">
          <MessageSquare size={20} />
          <span className="text-xs font-semibold hidden md:inline">Chat</span>
        </button>

        <button className="p-4 rounded-xl bg-gray-800 hover:bg-gray-700 text-white transition-all shadow-lg">
          <Settings size={20} />
        </button>

      </div>
    </div>
  );
}
