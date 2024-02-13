import { useEffect } from 'react';

import { useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { LandingView } from 'src/sections/landing/view';

// ----------------------------------------------------------------------

export default function LandingPage() {
  const { token } = useGetToken(TOKEN_PREFIX);

  useEffect(() => {
    if (token) {
      sessionStorage.clear(token);
    }
  }, [token]);

  return (
    <>
      <MetaHelmet title="Landing" />

      <LandingView />
    </>
  );
}
