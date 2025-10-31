import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { Login } from './Login';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

vi.mock('../services/auth.service');
vi.mock('../store/auth.store');

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const renderLogin = () => {
  return render(
    <ChakraProvider>
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    </ChakraProvider>
  );
};

describe('Login', () => {
  const mockLogin = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuthStore).mockReturnValue({
      isAuthenticated: false,
      user: null,
      token: null,
      login: mockLogin,
      logout: vi.fn(),
      initialize: vi.fn(),
    });
  });

  it('should render login form', () => {
    renderLogin();

    expect(screen.getByText('GSW Admin')).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument();
  });

  it('should show validation errors for empty fields', async () => {
    renderLogin();

    const submitButton = screen.getByRole('button', { name: /entrar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
    });
  });

  it('should call login service on valid submission', async () => {
    const mockResponse = {
      access_token: 'token123',
      user: { id: 1, email: 'admin@gsw.com', role: 'admin' },
    };
    vi.mocked(authService.login).mockResolvedValue(mockResponse);

    renderLogin();

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/senha/i);
    const submitButton = screen.getByRole('button', { name: /entrar/i });

    fireEvent.change(emailInput, { target: { value: 'admin@gsw.com' } });
    fireEvent.change(passwordInput, { target: { value: 'admin123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(authService.login).toHaveBeenCalledWith({
        email: 'admin@gsw.com',
        password: 'admin123',
      });
      expect(mockLogin).toHaveBeenCalledWith('token123', mockResponse.user);
      expect(mockNavigate).toHaveBeenCalledWith('/users');
    });
  });

  it('should show error toast on login failure', async () => {
    vi.mocked(authService.login).mockRejectedValue(
      new Error('Credenciais inválidas')
    );

    renderLogin();

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/senha/i);
    const submitButton = screen.getByRole('button', { name: /entrar/i });

    fireEvent.change(emailInput, { target: { value: 'wrong@test.com' } });
    fireEvent.change(passwordInput, { target: { value: 'wrong' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(authService.login).toHaveBeenCalled();
      expect(mockLogin).not.toHaveBeenCalled();
    });
  });
});
