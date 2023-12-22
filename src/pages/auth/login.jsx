import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { LoginView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export default function LoginPage() {
  return (
    <>
      <MetaHelmet title="Login" />
      <LoginView />
    </>
  );
}
