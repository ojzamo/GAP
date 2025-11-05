import { API_BASE_URL, ENDPOINTS, DEFAULT_HEADERS } from './config';
import type { User, CreateUserDto, UpdateUserDto } from '../types/user';

/**
 * User API Service
 * Handles all API calls to the backend user endpoints
 */

/**
 * Get all users
 * @returns {Promise<User[]>} Array of user objects
 */
export const getAllUsers = async (): Promise<User[]> => {
  const url = `${API_BASE_URL}${ENDPOINTS.USERS}`;
  console.log('📡 Calling API:', url);

  const response = await fetch(url, {
    method: 'GET',
    headers: DEFAULT_HEADERS
  });

  console.log('📥 Response status:', response.status);

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
  }

  return await response.json();
};

/**
 * Get a single user by ID
 * @param {number} id - User ID
 * @returns {Promise<User>} User object
 */
export const getUserById = async (id: number): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}${ENDPOINTS.USER_BY_ID(id)}`, {
    method: 'GET',
    headers: DEFAULT_HEADERS
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.status} ${response.statusText}`);
  }

  return await response.json();
};

/**
 * Create a new user
 * @param {CreateUserDto} userData - User data object
 * @returns {Promise<User>} Created user object
 */
export const createUser = async (userData: CreateUserDto): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}${ENDPOINTS.USERS}`, {
    method: 'POST',
    headers: DEFAULT_HEADERS,
    body: JSON.stringify(userData)
  });

  if (!response.ok) {
    throw new Error(`Failed to create user: ${response.status} ${response.statusText}`);
  }

  return await response.json();
};

/**
 * Update an existing user
 * @param {number} id - User ID
 * @param {UpdateUserDto} userData - Updated user data
 * @returns {Promise<void>}
 */
export const updateUser = async (id: number, userData: UpdateUserDto): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}${ENDPOINTS.USER_BY_ID(id)}`, {
    method: 'PUT',
    headers: DEFAULT_HEADERS,
    body: JSON.stringify(userData)
  });

  if (!response.ok) {
    throw new Error(`Failed to update user: ${response.status} ${response.statusText}`);
  }

  // PUT returns 204 No Content on success
  return;
};

/**
 * Delete a user
 * @param {number} id - User ID
 * @returns {Promise<void>}
 */
export const deleteUser = async (id: number): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}${ENDPOINTS.USER_BY_ID(id)}`, {
    method: 'DELETE',
    headers: {
      'accept': 'text/plain'
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to delete user: ${response.status} ${response.statusText}`);
  }

  // DELETE returns 204 No Content on success
  return;
};
