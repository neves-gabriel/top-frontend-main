import { lazy, Suspense } from 'react';
import { Spinner, Center } from '@chakra-ui/react';
import { Layout } from '../components/Layout';

const UsersRemote = lazy(() => import('users/App'));

export function Users() {
  return (
    <Layout>
      <Suspense
        fallback={
          <Center h="400px">
            <Spinner size="xl" color="blue.500" />
          </Center>
        }
      >
        <UsersRemote />
      </Suspense>
    </Layout>
  );
}
