// =============================================
// KONKER – Ethiopian Rummy 41
// Modular Zustand Game Store
// Generated: November 12, 2025 12:20 AM EAT
// =============================================
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { io } from 'socket.io-client';
export const useGameStore = create()(devtools((set, get) => ({
    socket: null,
    gameState: null,
    playerId: null,
    isConnected: false,
    connect: (token) => {
        const socket = io(import.meta.env.VITE_SOCKET_URL, {
            auth: { token },
            transports: ['websocket']
        });
        socket.on('connect', () => {
            console.log('Socket connected');
            set({ isConnected: true });
        });
        socket.on('disconnect', () => {
            set({ isConnected: false });
        });
        socket.on('state:init', (data) => {
            set({ gameState: data.state, playerId: data.your_player_id });
        });
        socket.on('state:update', (data) => {
            get().updateState(data.diff);
        });
        set({ socket });
    },
    disconnect: () => {
        get().socket?.disconnect();
        set({ socket: null, gameState: null, playerId: null, isConnected: false });
        #;
        #;
    },
    send: (event, data) => {
        get().socket?.emit(event, data);
    },
    setGameState: (state) => set({ gameState: state }),
    updateState: (diff) => set((state) => ({
        gameState: state.gameState ? { ...state.gameState, ...diff } : null
    }))
}), { name: 'konker-game-store' }));
