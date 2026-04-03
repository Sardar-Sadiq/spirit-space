import { create } from 'zustand';

export interface Position {
  x: number;
  y: number;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  jobTitle: string;
  position: Position;
  roomId?: string | null;
}

interface AppState {
  currentUser: Player | null;
  players: Record<string, Player>;
  setCurrentUser: (user: Player) => void;
  updateCurrentUserPosition: (pos: Position) => void;
  updatePlayerPosition: (id: string, pos: Position) => void;
  setPlayers: (players: Record<string, Player>) => void;
  addPlayer: (player: Player) => void;
  removePlayer: (id: string) => void;
}

export const useStore = create<AppState>((set) => ({
  currentUser: null,
  players: {},

  setCurrentUser: (user) => set({ currentUser: user }),
  
  updateCurrentUserPosition: (pos) => 
    set((state) => ({
      currentUser: state.currentUser ? { ...state.currentUser, position: pos } : null
    })),

  updatePlayerPosition: (id, pos) =>
    set((state) => ({
      players: {
        ...state.players,
        [id]: state.players[id] ? { ...state.players[id], position: pos } : state.players[id],
      }
    })),

  setPlayers: (players) => set({ players }),
  
  addPlayer: (player) =>
    set((state) => ({
      players: { ...state.players, [player.id]: player }
    })),
    
  removePlayer: (id) =>
    set((state) => {
      const newPlayers = { ...state.players };
      delete newPlayers[id];
      return { players: newPlayers };
    })
}));
