// =============================================
// KONKER – Ethiopian Rummy 41
// Socket.io Connection Wrapper
// Generated: November 12, 2025 12:20 AM EAT
// =============================================
import { io } from 'socket.io-client';
class SocketService {
    constructor() {
        Object.defineProperty(this, "socket", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: null
        });
    }
    connect(token) {
        this.socket = io(import.meta.env.VITE_SOCKET_URL, {
            auth: { token },
            transports: ['websocket'],
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000
        });
        this.socket.on('connect', () => {
            console.log('Connected to Konker server');
        });
        this.socket.on('connect_error', (err) => {
            console.error('Connection error:', err.message);
        });
        return this.socket;
        #;
        #;
    }
    getSocket() {
        return this.socket;
    }
    disconnect() {
        this.socket?.disconnect();
        this.socket = null;
    }
    on(event, listener) {
        this.socket?.on(event, listener);
    }
    off(event, listener) {
        this.socket?.off(event, listener);
    }
    emit(event, data) {
        this.socket?.emit(event, data);
    }
}
export const socketService = new SocketService();
