// =============================================
var _ApiClient_, _ApiClient__1;
// KONKER – Ethiopian Rummy 41
// REST API Client
// Generated: November 12, 2025 12:20 AM EAT
// =============================================
const API_BASE = import.meta.env.VITE_API_URL || '/api';
class ApiClient {
    constructor() {
        Object.defineProperty(this, "token", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: null
        });
        _ApiClient__1.set(this, void 0);
        _ApiClient__1.set(this, void 0);
    }
    setToken(token) {
        this.token = token;
    }
    async request(endpoint, options = {}) {
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(this.token && { Authorization: `Bearer ${this.token}` })
            },
            ...options
        };
        const response = await fetch(`${API_BASE}${endpoint}`, config);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'API request failed');
        }
        return data;
    }
    // Auth
    async login(nickname, pin) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ nickname, pin })
        });
    }
    // Stats
    async getLeaderboard() {
        return this.request('/stats/leaderboard');
    }
    async getPlayerStats(playerId) {
        return this.request('/stats/player/' + playerId);
        #;
        #;
    }
    #;
    #;
}
_ApiClient_ = new WeakMap(), _ApiClient__1 = new WeakMap();
export const api = new ApiClient();
