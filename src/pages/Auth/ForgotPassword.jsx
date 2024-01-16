import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import ForgotPassward from 'src/sections/auth/modern-forgot-password-view';
import { Helmet } from 'react-helmet-async';

// // ----------------------------------------------------------------------

// export default function ForgotPasswordPage() {
//   return (
//     <>
//       <MetaHelmet title="Forgot Password" />

//       <ForgotPassward />
//     </>
//   );
// }
// import { Helmet } from 'react-helmet-async';

// import { ModernForgotPasswordView } from 'src/sections/auth-demo/modern';

// ----------------------------------------------------------------------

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
