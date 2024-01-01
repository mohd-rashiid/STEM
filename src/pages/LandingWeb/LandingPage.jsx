import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { ContactView } from 'src/sections/landing/view';

// ----------------------------------------------------------------------

export default function LandingPage() {
  return (
    <>
      <MetaHelmet title="Landing" />

      <ContactView />
    </>
  );
}
