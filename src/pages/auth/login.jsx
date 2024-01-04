import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { LoginView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export default function LoginAdminPage() {
  return (
    <>
      <MetaHelmet title="Login" />
      <LoginView />
    </>
  );
}
