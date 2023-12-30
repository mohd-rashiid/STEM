import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import NewPasswordView from 'src/sections/auth/new-password-view';

// ----------------------------------------------------------------------

export default function NewPasswordPage() {
  return (
    <>
      <MetaHelmet title="Create Password" />

      <NewPasswordView />
    </>
  );
}
