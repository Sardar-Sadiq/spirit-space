import { useEffect, useRef } from 'react';
import { useStore, Position } from '@/store/useStore';

const MOVE_SPEED = 5;
const UPDATE_INTERVAL = 60; // Throttled Broadcast: 60ms

export const useKeyboardMovement = (broadcastPosition: (pos: Position) => void) => {
  const { currentUser, updateCurrentUserPosition } = useStore();
  
  const keys = useRef<{ [key: string]: boolean }>({});
  const lastBroadcastRef = useRef<number>(0);
  const positionRef = useRef<Position>({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (currentUser) {
      positionRef.current = currentUser.position;
    }
  }, [currentUser?.id]); // Only set initial on mount or auth change

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    const gameLoop = () => {
      let dx = 0;
      let dy = 0;

      if (keys.current['w'] || keys.current['arrowup']) dy -= MOVE_SPEED;
      if (keys.current['s'] || keys.current['arrowdown']) dy += MOVE_SPEED;
      if (keys.current['a'] || keys.current['arrowleft']) dx -= MOVE_SPEED;
      if (keys.current['d'] || keys.current['arrowright']) dx += MOVE_SPEED;

      if (dx !== 0 || dy !== 0) {
        // Diagonal normalization could go here.
        const newPos = {
          x: positionRef.current.x + dx,
          y: positionRef.current.y + dy,
        };

        positionRef.current = newPos;
        updateCurrentUserPosition(newPos);

        const now = Date.now();
        if (now - lastBroadcastRef.current >= UPDATE_INTERVAL) {
          broadcastPosition(newPos);
          lastBroadcastRef.current = now;
        }
      }

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [broadcastPosition, updateCurrentUserPosition]);

  return positionRef.current;
};
