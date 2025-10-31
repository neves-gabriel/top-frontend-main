/// <reference types="vite/client" />

declare module 'users/App' {
  const App: React.ComponentType;
  export default App;
}

declare module 'finance/App' {
  const App: React.ComponentType;
  export default App;
}

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_USERS_REMOTE: string;
  readonly VITE_FINANCE_REMOTE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
