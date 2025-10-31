import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useAuthStore } from './auth.store';
import { authService } from '../services/auth.service';

vi.mock('../services/auth.service');

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    vi.clearAllMocks();
  });

  describe('login', () => {
    it('should set user, token and isAuthenticated', () => {
      const user = { id: 1, email: 'test@test.com', role: 'admin' };
      const token = 'token123';

      useAuthStore.getState().login(token, user);

      const state = useAuthStore.getState();
      expect(state.user).toEqual(user);
      expect(state.token).toBe(token);
      expect(state.isAuthenticated).toBe(true);
      expect(authService.saveSession).toHaveBeenCalledWith(token, user);
    });
  });

  describe('logout', () => {
    it('should clear user, token and isAuthenticated', () => {
      useAuthStore.setState({
        user: { id: 1, email: 'test@test.com', role: 'admin' },
        token: 'token123',
        isAuthenticated: true,
      });

      useAuthStore.getState().logout();

      const state = useAuthStore.getState();
      expect(state.user).toBeNull();
      expect(state.token).toBeNull();
      expect(state.isAuthenticated).toBe(false);
      expect(authService.logout).toHaveBeenCalled();
    });
  });

  describe('initialize', () => {
    it('should load user and token from storage', () => {
      const user = { id: 1, email: 'test@test.com', role: 'admin' };
      const token = 'token123';
      vi.mocked(authService.getStoredToken).mockReturnValue(token);
      vi.mocked(authService.getStoredUser).mockReturnValue(user);

      useAuthStore.getState().initialize();

      const state = useAuthStore.getState();
      expect(state.user).toEqual(user);
      expect(state.token).toBe(token);
      expect(state.isAuthenticated).toBe(true);
    });

    it('should not set auth if no stored data', () => {
      vi.mocked(authService.getStoredToken).mockReturnValue(null);
      vi.mocked(authService.getStoredUser).mockReturnValue(null);

      useAuthStore.getState().initialize();

      const state = useAuthStore.getState();
      expect(state.user).toBeNull();
      expect(state.token).toBeNull();
      expect(state.isAuthenticated).toBe(false);
    });
  });
});
