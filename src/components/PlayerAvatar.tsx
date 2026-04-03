'use client';
import { memo, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Player } from '@/store/useStore';
import clsx from 'clsx';
import { Mic, MicOff, User, Video, VideoOff } from 'lucide-react';

interface PlayerAvatarProps {
  player: Player;
  isCurrentUser?: boolean;
}

const PlayerAvatar = memo(({ player, isCurrentUser }: PlayerAvatarProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideo, setHasVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // If this is the current user, let's grab their actual webcam to make it feel like Kumo Space
  useEffect(() => {
    if (isCurrentUser) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then((stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            setHasVideo(true);
            // In a real app, you'd pass this stream to LiveKit/Socket.io here
          }
        })
        .catch((err) => {
          console.error("Camera access denied or unavailable", err);
          setHasVideo(false);
        });
    } else {
      // Mocking other users having a video feed based on a dummy video or just image
      // For boilerplate, other users just show a cool gradient or their avatar.
      setHasVideo(false); 
    }
  }, [isCurrentUser]);

  return (
    <motion.div
      layout
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 30,
        mass: 1,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      className={clsx(
        'absolute flex flex-col items-center justify-center gap-2 -translate-x-1/2 -translate-y-1/2 z-10',
        isCurrentUser && 'z-50'
      )}
      style={{
        left: player.position.x,
        top: player.position.y,
      }}
    >
      {/* The Circular Video Bubble (Kumospace style) */}
      <div 
        className={clsx(
          'relative w-24 h-24 rounded-full flex items-center justify-center overflow-hidden border-4 shadow-xl bg-black',
          isCurrentUser ? 'border-primary shadow-[0_0_20px_rgba(0,255,204,0.4)]' : 'border-white/20'
        )}
      >
        {isCurrentUser ? (
          <video 
            ref={videoRef}
            autoPlay 
            muted // ALWAYS mute local to avoid feedback loop
            playsInline
            className="w-full h-full object-cover scale-x-[-1]" // Mirror effect
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-purple-800 flex items-center justify-center">
             <User className="text-white/50 w-10 h-10" />
          </div>
        )}

        {/* Mute indicator on bubble */}
        {isMuted && (
          <div className="absolute bottom-1 right-1 bg-red-500 rounded-full p-1 border-2 border-black">
            <MicOff size={10} className="text-white" />
          </div>
        )}
      </div>
      
      {/* Name Tag */}
      <div className="glass px-3 py-1.5 rounded-full text-xs whitespace-nowrap text-center shadow-lg transform transition hover:scale-105 backdrop-blur-md bg-black/60">
        <div className={clsx("font-semibold text-sm", isCurrentUser ? "text-primary tracking-wide shadow-primary/20" : "text-white")}>
          {player.name}
          {isCurrentUser && <span className="ml-1 text-xs text-white/50">(You)</span>}
        </div>
        {player.jobTitle && <div className="text-[10px] text-gray-400 mt-0.5">{player.jobTitle}</div>}
      </div>
    </motion.div>
  );
});

PlayerAvatar.displayName = 'PlayerAvatar';

export default PlayerAvatar;
