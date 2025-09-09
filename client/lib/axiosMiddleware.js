import axios from 'axios';

// Create axios instance specifically for middleware
// This instance doesn't use interceptors since middleware runs on the server
export const createMiddlewareAxios = (cookies = '') => {
  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
    timeout: 5000,
    headers: {
      'Content-Type': 'application/json',
      'Cookie': cookies,
    },
  });
};

export default createMiddlewareAxios;
