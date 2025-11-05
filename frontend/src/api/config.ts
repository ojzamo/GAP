/**
 * API Configuration
 * Centralized configuration for API endpoints
 */

// Backend API base URL
// Note: Backend is currently running on HTTP port 5105
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5105/api';

// API Endpoints
export const ENDPOINTS = {
  USERS: '/Users',
  USER_BY_ID: (id: number) => `/Users/${id}`
} as const;

// Default headers for API requests
export const DEFAULT_HEADERS = {
  'accept': 'text/plain',
  'Content-Type': 'application/json'
} as const;

// Request timeout in milliseconds
export const REQUEST_TIMEOUT = 30000;
