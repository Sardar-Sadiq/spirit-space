'use client';
import { memo } from 'react';
import clsx from 'clsx';

interface RoomData {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
}

const RoomArea = memo(({ room }: { room: RoomData }) => {
  return (
    <div
      className={clsx(
        "absolute rounded-3xl flex flex-col items-center pointer-events-none overflow-hidden transition-all",
        room.type === 'quiet' && "bg-blue-900/10 border-2 border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.1)]",
        room.type === 'conference' && "bg-emerald-900/10 border-2 border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.15)]",
        room.type === 'cafe' && "bg-amber-900/10 border-2 border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.15)]"
      )}
      style={{
        left: room.x,
        top: room.y,
        width: room.width,
        height: room.height,
      }}
    >
      <div 
        className={clsx(
          "w-full px-4 py-2 text-center border-b font-semibold tracking-wider text-sm",
          room.type === 'quiet' && "bg-blue-500/10 border-blue-500/20 text-blue-300",
          room.type === 'conference' && "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
          room.type === 'cafe' && "bg-amber-500/10 border-amber-500/20 text-amber-300"
        )}
      >
        {room.name}
      </div>
      
      {/* Decorative flooring for rooms */}
      {room.type === 'conference' && (
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_transparent_0,_#000_100%),repeating-linear-gradient(45deg,_#10b981_0,_#10b981_2px,_transparent_2px,_transparent_10px)] pointer-events-none" />
      )}
      {room.type === 'cafe' && (
         <div className="absolute inset-0 opacity-30 bg-[repeating-linear-gradient(90deg,_#78350f_0,_#78350f_10px,_#92400e_10px,_#92400e_20px)] pointer-events-none mix-blend-overlay" />
      )}
    </div>
  );
});

RoomArea.displayName = 'RoomArea';

export default RoomArea;
