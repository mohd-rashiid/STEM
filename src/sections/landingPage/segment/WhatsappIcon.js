import React from 'react';
import PropTypes from 'prop-types';

import { Box, CardMedia } from '@mui/material';

import whatsapp from 'src/assets/other/Whatsapp2.svg';

function WhatsappIcon({ link, isWeb }) {
  return (
    <Box color="white" position="fixed" bottom={100} right={isWeb ? 100 : 20}>
      <a href={`https://api.whatsapp.com/send?phone=${link}`}>
        <CardMedia
          component="img"
          src={whatsapp}
          // title="babyday-whatsapp"
          loading="eager"
          alt="whatsapp"
          width={50}
          height={50}
        />
      </a>
    </Box>
  );
}

export default WhatsappIcon;

WhatsappIcon.propTypes = {
  link: PropTypes.any,
  isWeb: PropTypes.any,
};
