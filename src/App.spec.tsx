import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { App } from './App';
import { useAuthStore } from './store/auth.store';

vi.mock('./store/auth.store');
vi.mock('./pages/Login', () => ({
  Login: () => <div>Login Page</div>,
}));
vi.mock('./pages/Users', () => ({
  Users: () => <div>Users Page</div>,
}));
vi.mock('./pages/Finance', () => ({
  Finance: () => <div>Finance Page</div>,
}));

describe('App', () => {
  const mockInitialize = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuthStore).mockReturnValue({
      user: null,
      token: null,
      isAuthenticated: false,
      login: vi.fn(),
      logout: vi.fn(),
      initialize: mockInitialize,
    });
  });

  it('should call initialize on mount', async () => {
    render(<App />);

    await waitFor(() => {
      expect(mockInitialize).toHaveBeenCalled();
    });
  });

  it('should render login page when not authenticated', async () => {
    window.history.pushState({}, '', '/login');
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Login Page')).toBeInTheDocument();
    });
  });

  it('should redirect to users when accessing root path', async () => {
    vi.mocked(useAuthStore).mockReturnValue({
      user: { id: 1, email: 'test@test.com', role: 'admin' },
      token: 'token123',
      isAuthenticated: true,
      login: vi.fn(),
      logout: vi.fn(),
      initialize: mockInitialize,
    });

    window.history.pushState({}, '', '/');
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Users Page')).toBeInTheDocument();
    });
  });

  it('should render users page when authenticated and accessing /users', async () => {
    vi.mocked(useAuthStore).mockReturnValue({
      user: { id: 1, email: 'test@test.com', role: 'admin' },
      token: 'token123',
      isAuthenticated: true,
      login: vi.fn(),
      logout: vi.fn(),
      initialize: mockInitialize,
    });

    window.history.pushState({}, '', '/users');
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Users Page')).toBeInTheDocument();
    });
  });

  it('should render finance page when authenticated and accessing /finance', async () => {
    vi.mocked(useAuthStore).mockReturnValue({
      user: { id: 1, email: 'test@test.com', role: 'admin' },
      token: 'token123',
      isAuthenticated: true,
      login: vi.fn(),
      logout: vi.fn(),
      initialize: mockInitialize,
    });

    window.history.pushState({}, '', '/finance');
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Finance Page')).toBeInTheDocument();
    });
  });

  it('should redirect to login when not authenticated and accessing protected route', async () => {
    window.history.pushState({}, '', '/users');
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Login Page')).toBeInTheDocument();
    });
  });
});
