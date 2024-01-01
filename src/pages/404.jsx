import PropTypes from 'prop-types';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { NotFoundView } from 'src/sections/error';

// ----------------------------------------------------------------------

export default function NotFoundPage({ isInner }) {
  return (
    <>
      <MetaHelmet title="404 Page Not Found!" />

      <NotFoundView isInner />
    </>
  );
}

NotFoundPage.propTypes = {
  isInner: PropTypes.bool,
};
