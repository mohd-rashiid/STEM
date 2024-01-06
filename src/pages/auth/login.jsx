import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import PropTypes from 'prop-types';

import { LoginView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export default function LoginAdminPage({role}) {
  return (
    <>
      <MetaHelmet title="Login" />
      <LoginView role={role}/>
    </>
  );
}
LoginAdminPage.propTypes = {
 
  role: PropTypes.string,
};
