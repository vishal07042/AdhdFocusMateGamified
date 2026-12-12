import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';
import './index.css';
import App from './App.jsx';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const CLERK_ENABLED = Boolean(PUBLISHABLE_KEY);

if (!CLERK_ENABLED) {
  console.warn(
    'Missing Clerk publishable key (VITE_CLERK_PUBLISHABLE_KEY). Starting without authentication.',
  );
}

const app = <App clerkEnabled={CLERK_ENABLED} />;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {CLERK_ENABLED ? (
      <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
        {app}
      </ClerkProvider>
    ) : (
      app
    )}
  </StrictMode>,
);
