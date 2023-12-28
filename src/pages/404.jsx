import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet-async';

import { NotFoundView } from 'src/sections/error';

// ----------------------------------------------------------------------

export default function NotFoundPage({ isInner }) {
  return (
    <>
      <Helmet>
        <title> 404 Page Not Found!</title>
      </Helmet>

      <NotFoundView isInner />
    </>
  );
}

NotFoundPage.propTypes = {
  isInner: PropTypes.bool,
};
