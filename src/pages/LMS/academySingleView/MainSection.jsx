import React from 'react';
import PropTypes from 'prop-types';

import { Image } from '@mui/icons-material';
import { Box, Stack, Typography } from '@mui/material';

import exclusiveimage from 'src/assets/other/Exclusive_badge.png';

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
          <Image
            alt="exclusive badge"
            src={exclusiveimage}
            sx={{
              width: '50px', // Adjust size as needed
              height: 'auto',
            }}
          />
        )}
      </Stack>

      {/* Description directly under the title, no extra space */}
      <Typography
        fontSize={15}
        fontWeight={400}
        color="white"
        textAlign="justify"
        sx={{ mt: '10px' }}
      >
        {courseDetails?.description}
      </Typography>
    </Box>
  );
}

MainSection.propTypes = {
  courseDetails: PropTypes.any,
};
