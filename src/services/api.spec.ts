import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { api } from './api';

describe('api', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    delete (window as any).location;
    (window as any).location = { href: '' };
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should have correct baseURL', () => {
    expect(api.defaults.baseURL).toBeDefined();
  });

  it('should have correct headers', () => {
    expect(api.defaults.headers['Content-Type']).toBe('application/json');
  });

  it('should add Authorization header when token exists', async () => {
    const token = 'test-token-123';
    localStorage.setItem('token', token);

    const mockAdapter = vi.fn((config) => config);
    api.interceptors.request.use(mockAdapter);

    const config = await api.interceptors.request.handlers[0].fulfilled({
      headers: {},
    });

    expect(config.headers.Authorization).toBe(`Bearer ${token}`);
  });

  it('should not add Authorization header when token does not exist', async () => {
    const mockAdapter = vi.fn((config) => config);
    api.interceptors.request.use(mockAdapter);

    const config = await api.interceptors.request.handlers[0].fulfilled({
      headers: {},
    });

    expect(config.headers.Authorization).toBeUndefined();
  });

  it('should handle successful response', async () => {
    const response = { data: { message: 'success' } };
    const result = await api.interceptors.response.handlers[0].fulfilled(response);
    expect(result).toEqual(response);
  });

  it('should redirect to login on 401 error', async () => {
    localStorage.setItem('token', 'token123');
    localStorage.setItem('user', JSON.stringify({ id: 1 }));

    const error = {
      response: {
        status: 401,
      },
    };

    try {
      await api.interceptors.response.handlers[0].rejected(error);
    } catch (e) {
      expect(localStorage.getItem('token')).toBeNull();
      expect(localStorage.getItem('user')).toBeNull();
      expect(window.location.href).toBe('/login');
    }
  });

  it('should not redirect on other errors', async () => {
    const error = {
      response: {
        status: 500,
      },
    };

    try {
      await api.interceptors.response.handlers[0].rejected(error);
    } catch (e) {
      expect(window.location.href).toBe('');
    }
  });
});
