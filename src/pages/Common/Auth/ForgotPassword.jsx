
import { Helmet } from 'react-helmet-async';

import ForgotPassward from 'src/sections/auth/modern-forgot-password-view';

export default function ForgotPasswordPage() {
  return (
    <>
      <Helmet>
        <title> Auth Classic: Forgot Password</title>
      </Helmet>

      <ForgotPassward />
    </>
  );
}
