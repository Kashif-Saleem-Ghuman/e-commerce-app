import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
    timeout: 10000,
    withCredentials: true, // Enable cookies for cross-origin requests
    headers: {
        'Content-Type': 'application/json',
    },
});

// CSRF token storage
let csrfToken = null;

// Function to fetch CSRF token
const fetchCSRFToken = async () => {
    try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL || '/api'}/csrf-token`, {
            withCredentials: true
        });
        console.log('CSRF token fetched:', response.data.csrfToken);
        csrfToken = response.data.csrfToken;
        return csrfToken;
    } catch (error) {
        console.error('Failed to fetch CSRF token:', error);
        return null;
    }
};

// Request interceptor to add CSRF token
api.interceptors.request.use(
    async (config) => {
        // Skip CSRF for GET requests and the CSRF token endpoint itself
        if (config.method === 'get' || config.url === '/csrf-token') {
            return config;
        }
        
        // Fetch CSRF token if not available
        if (!csrfToken) {
            await fetchCSRFToken();
        }
        
        // Add CSRF token to body (csurf expects it in body, not headers)
        if (csrfToken && config.data) {
            if (typeof config.data === 'string') {
                const data = JSON.parse(config.data);
                data._csrf = csrfToken;
                config.data = JSON.stringify(data);
            } else if (typeof config.data === 'object') {
                config.data._csrf = csrfToken;
            }
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        // Handle CSRF token errors
        if (error.response?.status === 403 && 
            (error.response?.data?.message?.includes('CSRF') || 
             error.response?.data?.message?.includes('Forbidden'))) {
            console.log('CSRF token invalid, fetching new token...');
            csrfToken = null; // Clear invalid token
            await fetchCSRFToken(); // Fetch new token
            // Retry the original request
            return api.request(error.config);
        }
        
        // Handle 401 Unauthorized
        if (error.response?.status === 401) {
            // Clear any stored tokens
            csrfToken = null;
            // Redirect to login (this will be handled by the component)
            if (typeof window !== 'undefined') {
                window.location.href = '/login';
            }
        }
        
        return Promise.reject(error);
    }
);

// Export the CSRF token fetcher for manual use
export { fetchCSRFToken };

export default api;
