/**
 * Common Types and Interfaces
 * Centralized type definitions for the application
 */

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Event types
export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  category: string;
  status: 'upcoming' | 'live' | 'completed';
  participants: number;
  description?: string;
  imageUrl?: string;
}

// Complaint types
export interface Complaint {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  status: 'pending' | 'resolved';
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

// Attendance types
export interface AttendanceRecord {
  id: string;
  name: string;
  email: string;
  scanTime: string;
  status: 'present' | 'absent' | 'late';
  eventId?: string;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'volunteer' | 'participant';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// Registration types
export interface Registration {
  id: string;
  userId: string;
  eventId: string;
  registeredAt: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  qrCode?: string;
}

// Poll types
export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  status: 'active' | 'closed';
  createdAt: string;
  endsAt?: string;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
  color: string;
}

// Generic request/response wrappers
export interface RequestPayload<T = any> {
  data: T;
  metadata?: Record<string, any>;
}

export interface ErrorResponse {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}

// Status types
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  data: T | null;
  status: Status;
  error: Error | null;
  isLoading: boolean;
  isError: boolean;
}
