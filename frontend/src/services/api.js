import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 second timeout
});

// Error message mapping for user-friendly messages
const getErrorMessage = (error) => {
    if (!error.response) {
        if (error.code === 'ECONNABORTED') return 'Request timed out. Please try again.';
        if (error.message === 'Network Error') return 'Unable to connect to server. Please check your internet connection.';
        return 'An unexpected error occurred. Please try again.';
    }

    const { status, data } = error.response;

    // Use server-provided message if available
    if (data?.message) return data.message;

    // Default messages based on status code
    switch (status) {
        case 400: return 'Invalid request. Please check your input.';
        case 401: return 'Session expired. Please login again.';
        case 403: return 'You do not have permission to perform this action.';
        case 404: return 'The requested resource was not found.';
        case 409: return 'This resource already exists.';
        case 422: return 'Validation failed. Please check your input.';
        case 429: return 'Too many requests. Please wait a moment.';
        case 500: return 'Server error. Please try again later.';
        case 502: return 'Server is temporarily unavailable.';
        case 503: return 'Service unavailable. Please try again later.';
        default: return 'An error occurred. Please try again.';
    }
};

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for comprehensive error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Create enhanced error object
        const enhancedError = {
            ...error,
            userMessage: getErrorMessage(error),
            statusCode: error.response?.status,
            serverMessage: error.response?.data?.message,
        };

        // Handle 401 - redirect to login
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Only redirect if not already on login page
            if (!window.location.pathname.includes('/login')) {
                window.location.href = '/login';
            }
        }

        // Log error in development
        if (import.meta.env.DEV) {
            console.error('API Error:', {
                url: error.config?.url,
                method: error.config?.method,
                status: error.response?.status,
                message: enhancedError.userMessage,
            });
        }

        return Promise.reject(enhancedError);
    }
);

export default api;
