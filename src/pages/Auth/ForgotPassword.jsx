import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import ForgotPassward from 'src/sections/auth/forgot-password';

// ----------------------------------------------------------------------

export default function ForgotPasswordPage() {
  return (
    <>
      <MetaHelmet title="Create Password" />

      <ForgotPassward />
    </>
  );
}
