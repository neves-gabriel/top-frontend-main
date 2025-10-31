import { lazy, Suspense } from 'react';
import { Spinner, Center } from '@chakra-ui/react';
import { Layout } from '../components/Layout';

const FinanceRemote = lazy(() => import('finance/App'));

export function Finance() {
  return (
    <Layout>
      <Suspense
        fallback={
          <Center h="400px">
            <Spinner size="xl" color="blue.500" />
          </Center>
        }
      >
        <FinanceRemote />
      </Suspense>
    </Layout>
  );
}
