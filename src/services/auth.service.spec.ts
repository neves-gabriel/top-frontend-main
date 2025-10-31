import { describe, it, expect, beforeEach, vi } from 'vitest';
import { authService } from './auth.service';
import { api } from './api';

vi.mock('./api');

describe('authService', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('login', () => {
    it('should call API with credentials', async () => {
      const mockResponse = {
        access_token: 'token123',
        user: { id: 1, email: 'test@test.com', role: 'admin' },
      };
      vi.mocked(api.post).mockResolvedValue({ data: mockResponse });

      const result = await authService.login({
        email: 'test@test.com',
        password: 'password',
      });

      expect(api.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@test.com',
        password: 'password',
      });
      expect(result).toEqual(mockResponse);
    });
  });

  describe('saveSession', () => {
    it('should save token and user to localStorage', () => {
      const user = { id: 1, email: 'test@test.com', role: 'admin' };
      authService.saveSession('token123', user);

      expect(localStorage.getItem('token')).toBe('token123');
      expect(localStorage.getItem('user')).toBe(JSON.stringify(user));
    });
  });

  describe('getStoredToken', () => {
    it('should return stored token', () => {
      localStorage.setItem('token', 'token123');
      expect(authService.getStoredToken()).toBe('token123');
    });

    it('should return null if no token', () => {
      expect(authService.getStoredToken()).toBeNull();
    });
  });

  describe('getStoredUser', () => {
    it('should return parsed user', () => {
      const user = { id: 1, email: 'test@test.com', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(user));
      expect(authService.getStoredUser()).toEqual(user);
    });

    it('should return null if no user', () => {
      expect(authService.getStoredUser()).toBeNull();
    });
  });

  describe('logout', () => {
    it('should remove token and user from localStorage', () => {
      localStorage.setItem('token', 'token123');
      localStorage.setItem('user', JSON.stringify({ id: 1 }));

      authService.logout();

      expect(localStorage.getItem('token')).toBeNull();
      expect(localStorage.getItem('user')).toBeNull();
    });
  });
});
