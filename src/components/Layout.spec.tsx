import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { Layout } from './Layout';
import { useAuthStore } from '../store/auth.store';

vi.mock('../store/auth.store');

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: '/users' }),
  };
});

const renderLayout = (children: React.ReactNode) => {
  return render(
    <ChakraProvider>
      <BrowserRouter>
        <Layout>{children}</Layout>
      </BrowserRouter>
    </ChakraProvider>
  );
};

describe('Layout', () => {
  const mockLogout = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuthStore).mockReturnValue({
      isAuthenticated: true,
      user: { id: 1, email: 'admin@gsw.com', role: 'admin' },
      token: 'token123',
      login: vi.fn(),
      logout: mockLogout,
      initialize: vi.fn(),
    });
  });

  it('should render header with user email', () => {
    renderLayout(<div>Content</div>);

    expect(screen.getByText('GSW Admin')).toBeInTheDocument();
    expect(screen.getByText('admin@gsw.com')).toBeInTheDocument();
  });

  it('should render navigation buttons', () => {
    renderLayout(<div>Content</div>);

    expect(screen.getByRole('button', { name: /usuários/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /finanças/i })).toBeInTheDocument();
  });

  it('should render children content', () => {
    renderLayout(<div>Test Content</div>);

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should call logout when clicking Sair', () => {
    renderLayout(<div>Content</div>);

    const logoutButton = screen.getByRole('button', { name: /sair/i });
    fireEvent.click(logoutButton);

    expect(mockLogout).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });

  it('should navigate when clicking navigation buttons', () => {
    renderLayout(<div>Content</div>);

    const usersButton = screen.getByRole('button', { name: /usuários/i });
    fireEvent.click(usersButton);

    expect(mockNavigate).toHaveBeenCalledWith('/users');
  });
});
