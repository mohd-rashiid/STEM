import React from 'react';
import PropTypes from 'prop-types';

// import { Image } from '@mui/icons-material';
import { Box, Stack, CardMedia, Typography } from '@mui/material';

import exclusiveimage from 'src/assets/other/exclusive_badge_new.png';

export default function MainSection({ courseDetails }) {
  return (
    <Box sx={{ backgroundColor: '#1A447B', width: '100%', height: 300, px: 10, py: 7 }}>
      <Stack direction="row" alignItems="center" spacing={1}>
        {/* Title */}
        <Typography fontSize={24} fontWeight={700} color="white">
          {courseDetails?.title}
        </Typography>

        {/* Exclusive Badge (Close to Title) */}
        {courseDetails?.is_exclusive && (
          <CardMedia
            component="img"
            alt="exclusive badge"
            src={exclusiveimage}
            sx={{
              width: '55px', // Adjust size as needed
              height: 'auto',
            }}
          />
        )}
      </Stack>

      {/* Description directly under the title, no extra space */}
      <Box sx={{ width: '60%' }}>
        <Typography
          fontSize={15}
          fontWeight={400}
          textAlign="justify"
          sx={{ mt: '10px', color: '#FFFFFF' }}
        >
          {courseDetails?.description}
        </Typography>
      </Box>
    </Box>
  );
}

MainSection.propTypes = {
  courseDetails: PropTypes.any,
};
