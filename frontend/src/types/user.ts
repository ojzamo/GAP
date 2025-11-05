/**
 * User Type Definitions
 */

// Full user object returned from API
export interface User {
  id: number;
  name: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  createdAt: string;
}

// DTO for creating a new user (no id or createdAt)
export interface CreateUserDto {
  name: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

// DTO for updating a user (no id or createdAt)
export interface UpdateUserDto {
  name: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
}

// Form data for the user form component
export interface UserFormData {
  name: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}
