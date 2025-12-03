import axios from 'axios';

const API_BASE_URL = 'https://app.startinfinity.com/api/v2';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-API-Version': '2025-12-01.morava',
    },
});

export const setAuthToken = (token: string) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common['Authorization'];
    }
};

// Also add an interceptor to dynamically add the token if it's not set in defaults yet
// This is useful if the api instance is imported before the token is set
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('infinity_api_key');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
