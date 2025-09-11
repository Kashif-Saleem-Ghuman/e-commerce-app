import api from '../lib/axios.js';

export const authService = {
    // Register new user
    async register(userData) {
        try {
            const response = await api.post('/register', userData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Login user
    async login(credentials) {
        try {
            const response = await api.post('/login', credentials);
            
            // Store user data in localStorage (server handles cookie setting)
            if (response.data.user) {
                localStorage.setItem('user', JSON.stringify(response.data.user));
            }
            
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Logout user
    async logout() {
        try {
            // Clear localStorage (server handles cookie clearing)
            localStorage.removeItem('user');
            const response = await api.get('/logout');
            return response.data;
        } catch (error) {
            // Even if the API call fails, clear local data
            localStorage.removeItem('user');
            throw error.response?.data || error.message;
        }
    },


    async validateToken() {
        try {
            const response = await api.get('/validateToken');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    async currentUser() {
        try {
            const response = await api.get('/current-user');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get current user from localStorage
    getCurrentUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    // Check if user is authenticated by checking localStorage
    isAuthenticated() {
        const user = this.getCurrentUser();
        return user !== null;
    }
};
