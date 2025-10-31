import { ReactNode } from 'react';
import {
  Box,
  Flex,
  HStack,
  Button,
  Text,
  Container,
  useColorModeValue,
} from '@chakra-ui/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/users', label: 'Usuários' },
    { path: '/finance', label: 'Finanças' },
  ];

  return (
    <Box minH="100vh" bg={useColorModeValue('gray.50', 'gray.900')}>
      <Box bg={bg} px={4} borderBottom="1px" borderColor={borderColor}>
        <Flex h={16} alignItems="center" justifyContent="space-between">
          <HStack spacing={8}>
            <Text fontSize="xl" fontWeight="bold" color="blue.500">
              GSW Admin
            </Text>
            <HStack spacing={4}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  variant={location.pathname === item.path ? 'solid' : 'ghost'}
                  colorScheme="blue"
                  onClick={() => navigate(item.path)}
                >
                  {item.label}
                </Button>
              ))}
            </HStack>
          </HStack>

          <HStack spacing={4}>
            <Text fontSize="sm" color="gray.600">
              {user?.email}
            </Text>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Sair
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Container maxW="container.xl" py={8}>
        {children}
      </Container>
    </Box>
  );
}
