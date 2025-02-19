import PropTypes from 'prop-types';

import Box from '@mui/material/Box';

import MainHeader from '../main/main-header';
import MainFooter from '../main/main-footer';

export default function SimpleHeaderLayout({ children, image, name }) {

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: 1, }}>

      <MainHeader noBanner />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
        }}
      >
        {children}
      </Box>

      <MainFooter />
    </Box>
  );
}

SimpleHeaderLayout.propTypes = {
  children: PropTypes.node,
  image: PropTypes.string,
  name: PropTypes.string,
};
