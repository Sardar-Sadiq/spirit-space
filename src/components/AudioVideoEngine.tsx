'use client';
import { useEffect, useState, useMemo } from 'react';
import { useStore, Position } from '@/store/useStore';
import { ROOMS } from './Map';

const MAX_HEARING_RANGE = 800; // px
const VIDEO_PROXIMITY_THRESHOLD = 300; // px

/**
 * Utility to calculate euclidean distance
 */
function getDistance(pos1: Position, pos2: Position) {
  return Math.sqrt(Math.pow(pos1.x - pos2.x, 2) + Math.pow(pos1.y - pos2.y, 2));
}

/**
 * Checks if a position is inside any defined room rectangle.
 */
function getRoomForPosition(pos: Position) {
  return ROOMS.find(r => 
    pos.x >= r.x && pos.x <= r.x + r.width &&
    pos.y >= r.y && pos.y <= r.y + r.height
  )?.id || null;
}

export default function AudioVideoEngine() {
  const { currentUser, players } = useStore();
  
  // This engine would ideally coordinate with LiveKit's useTracks or useParticipants hooks.
  // For boilerplate, we'll demonstrate the calculation loop.

  useEffect(() => {
    if (!currentUser) return;

    const interval = setInterval(() => {
      const myRoom = getRoomForPosition(currentUser.position);

      Object.values(players).forEach(player => {
        const theirRoom = getRoomForPosition(player.position);
        const distance = getDistance(currentUser.position, player.position);

        let finalVolume = 0;
        let shouldShowVideo = false;

        // Sound Blocking Logic
        if (myRoom && theirRoom === myRoom) {
          // Conference Mode: Everyone in the same room hears each other 100%
          finalVolume = 1.0;
        } else if ((myRoom && !theirRoom) || (!myRoom && theirRoom) || (myRoom && theirRoom && myRoom !== theirRoom)) {
          // If User A is inside a room and User B is outside, or they are in different rooms, Volume = 0
          finalVolume = 0;
        } else {
          // Both are outside: Volume drops off with distance
          finalVolume = Math.max(0, 1 - (distance / MAX_HEARING_RANGE));
        }

        // Proximity Video Logic
        if (distance < VIDEO_PROXIMITY_THRESHOLD || (myRoom && myRoom === theirRoom)) {
          shouldShowVideo = true;
        }

        // --- Apply to LiveKit or WebRTC Elements ---
        // For example:
        // const audioEl = document.getElementById(`audio-${player.id}`) as HTMLAudioElement;
        // if (audioEl) audioEl.volume = finalVolume;
        //
        // You would use `shouldShowVideo` to determine if you subscribe to their LiveKit video track.
        
        // console.log(`Player ${player.id}: Vol: ${finalVolume}, Video: ${shouldShowVideo}`);
      });
      
    }, 200); // 5 times a second should be smooth enough for volume changes

    return () => clearInterval(interval);
  }, [currentUser, players]);

  return null; // This is a logic-only component. UI for video is handled in VideoOverlay.
}
