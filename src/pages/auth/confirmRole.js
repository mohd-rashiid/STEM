import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import ConfirmRoleView from 'src/sections/auth/confirm-role';

export default function ConfirmRole() {
  return (
    <>
      <MetaHelmet title="Set Roles" />
      <ConfirmRoleView />
    </>
  );
}
