'use client';
import { useRef } from 'react';
import { useStore, Position } from '@/store/useStore';
import { useKeyboardMovement } from '@/hooks/useKeyboardMovement';
import PlayerAvatar from './PlayerAvatar';
import RoomArea from './RoomArea';

// The "Rooms" are styled areas representing sections of the virtual office
export const ROOMS = [
  { id: 'Room_1', name: 'Quiet Working Zone', x: 200, y: 150, width: 400, height: 350, type: 'quiet' },
  { id: 'Room_2', name: 'Main Conference Board', x: 800, y: 400, width: 500, height: 400, type: 'conference' },
  { id: 'Room_3', name: 'Watercooler Cafe', x: 100, y: 700, width: 350, height: 300, type: 'cafe' },
];

export default function Map() {
  const { currentUser, players } = useStore();
  const mapRef = useRef<HTMLDivElement>(null);

  // Throttled broadcast mock (simulating websocket output)
  const broadcastPosition = (pos: Position) => {
    // console.log("Broadcasting to Socket.io / Ably: ", pos);
  };

  useKeyboardMovement(broadcastPosition);

  // We calculate a transform to keep the camera centered on the player (Kumospace style camera track)
  const isBrowser = typeof window !== 'undefined';
  const cameraX = currentUser && isBrowser ? window.innerWidth / 2 - currentUser.position.x : 0;
  const cameraY = currentUser && isBrowser ? window.innerHeight / 2 - currentUser.position.y : 0;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0d1117]">
      {/* Background World layer with Camera Tracking */}
      <div 
        ref={mapRef}
        className="absolute transition-transform duration-75 ease-linear will-change-transform"
        style={{
          width: 4000,
          height: 4000,
          transform: `translate(${cameraX}px, ${cameraY}px)`,
          // Elegant wooden floor/grid style for office base
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.03) 2px, transparent 2px), 
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
            radial-gradient(circle at 50% 50%, #161b22 0%, #0d1117 100%)
          `,
          backgroundSize: '100px 100px, 100px 100px, 100% 100%',
        }}
      >
        {/* Render Environment "Furniture" and Room Bounds */}
        {ROOMS.map(room => (
          <RoomArea key={room.id} room={room} />
        ))}

        {/* Decorative elements representing Kumospace furniture (top down) */}
        {/* Desks in Quiet Zone */}
        <div className="absolute left-[250px] top-[200px] w-20 h-12 bg-white/10 rounded-sm border border-white/20 shadow-lg" />
        <div className="absolute left-[400px] top-[200px] w-20 h-12 bg-white/10 rounded-sm border border-white/20 shadow-lg" />
        <div className="absolute left-[250px] top-[300px] w-20 h-12 bg-white/10 rounded-sm border border-white/20 shadow-lg" />
        <div className="absolute left-[400px] top-[300px] w-20 h-12 bg-white/10 rounded-sm border border-white/20 shadow-lg" />
        
        {/* Conference Table */}
        <div className="absolute left-[880px] top-[500px] w-[340px] h-[150px] rounded-[50px] bg-gradient-to-r from-gray-800 to-gray-700 border-4 border-gray-600 shadow-2xl flex items-center justify-center">
             <div className="text-gray-500 font-bold tracking-widest text-2xl uppercase opacity-20">Boardroom</div>
        </div>
        
        {/* Cafe / Bar */}
        <div className="absolute left-[150px] top-[750px] w-[250px] h-16 bg-amber-900/40 rounded-full border border-amber-500/30 shadow-lg flex items-center justify-center">
            <div className="text-amber-500/50 text-xs font-bold uppercase tracking-widest">Coffee Bar</div>
        </div>

        {/* Players */}
        {Object.values(players).map((player) => (
          <PlayerAvatar key={player.id} player={player} />
        ))}
        
        {currentUser && (
          <PlayerAvatar player={currentUser} isCurrentUser />
        )}
      </div>
    </div>
  );
}
