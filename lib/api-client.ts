import axios, { AxiosInstance } from 'axios';
import Cookies from 'js-cookie';
import type {
  LoginRequest,
  LoginResponse,
  ApiKey,
  CreateApiKeyRequest,
  Transcription,
  TranscriptionListResponse,
  User,
  UpdateUserRequest,
  CreateUserRequest,
} from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
const TOKEN_COOKIE_NAME = 'admin_token';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      const token = Cookies.get(TOKEN_COOKIE_NAME);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          Cookies.remove(TOKEN_COOKIE_NAME);
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await this.client.post<LoginResponse>('/api/admin/login', data);
    Cookies.set(TOKEN_COOKIE_NAME, response.data.access_token, { expires: 7 });
    return response.data;
  }

  logout(): void {
    Cookies.remove(TOKEN_COOKIE_NAME);
  }

  getToken(): string | undefined {
    return Cookies.get(TOKEN_COOKIE_NAME);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  async getApiKeys(skip = 0, limit = 100): Promise<ApiKey[]> {
    const response = await this.client.get('/api/admin/api-keys', {
      params: { skip, limit },
    });
    // API may return an object with items array or direct array
    const data = response.data;
    return Array.isArray(data) ? data : [];
  }

  async createApiKey(data: CreateApiKeyRequest): Promise<ApiKey> {
    const response = await this.client.post<ApiKey>('/api/admin/api-keys', data);
    return response.data;
  }

  async deleteApiKey(keyId: number): Promise<void> {
    await this.client.delete(`/api/admin/api-keys/${keyId}`);
  }

  async getTranscriptions(skip = 0, limit = 100): Promise<Transcription[]> {
    const response = await this.client.get<TranscriptionListResponse>('/api/admin/transcriptions', {
      params: { skip, limit },
    });
    // API returns {transcriptions: [], total: number}
    const data = response.data;
    if (data && typeof data === 'object' && 'transcriptions' in data) {
      return Array.isArray(data.transcriptions) ? data.transcriptions : [];
    }
    // Fallback for direct array response
    return Array.isArray(data) ? data : [];
  }

  async getUsers(skip = 0, limit = 100): Promise<User[]> {
    const response = await this.client.get('/api/admin/users', {
      params: { skip, limit },
    });
    const data = response.data;
    return Array.isArray(data) ? data : [];
  }

  async getUser(userId: number): Promise<User> {
    const response = await this.client.get<User>(`/api/admin/users/${userId}`);
    return response.data;
  }

  async createUser(data: CreateUserRequest): Promise<User> {
    const response = await this.client.post<User>('/api/admin/users', data);
    return response.data;
  }

  async updateUser(userId: number, data: UpdateUserRequest): Promise<User> {
    const response = await this.client.put<User>(`/api/admin/users/${userId}`, data);
    return response.data;
  }

  async deactivateUser(userId: number): Promise<void> {
    await this.client.delete(`/api/admin/users/${userId}`);
  }
}

export const apiClient = new ApiClient();
