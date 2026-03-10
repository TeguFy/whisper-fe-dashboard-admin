export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface ApiKey {
  id: number;
  key: string;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
  last_used_at: string | null;
}

export interface CreateApiKeyRequest {
  name: string;
  description: string;
}

export interface Transcription {
  id: number;
  filename: string;
  text: string | null;
  language: string | null;
  duration: number | null;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error_message: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface TranscriptionListResponse {
  transcriptions: Transcription[];
  total: number;
}

export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string | null;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  last_login_at: string | null;
}

export interface UpdateUserRequest {
  full_name?: string;
  password?: string;
}

export interface CreateUserRequest {
  email: string;
  username: string;
  password: string;
  full_name?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  skip: number;
  limit: number;
}
