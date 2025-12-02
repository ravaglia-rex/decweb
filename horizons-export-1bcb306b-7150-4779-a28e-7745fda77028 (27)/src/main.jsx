
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Auth0Provider } from '@auth0/auth0-react';
import App from '@/App';
import '@/index.css';
import { AuthProvider } from '@/contexts/SupabaseAuthContext';

const domain = import.meta.env.VITE_AUTH0_DOMAIN;
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
const redirectUri =
  import.meta.env.VITE_AUTH0_REDIRECT_URI || window.location.origin;

if (!domain || !clientId) {
  console.warn('Auth0 DOMAIN or CLIENT_ID is missing – auth will be disabled.');
}

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root container element with id "root" not found');
}

const root = ReactDOM.createRoot(container);

const app = (
  <AuthProvider>
    <App />
  </AuthProvider>
);

if (domain && clientId) {
  root.render(
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: redirectUri,
      }}
    >
      {app}
    </Auth0Provider>
  );
} else {
  root.render(app);
}
