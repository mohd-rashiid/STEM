import React from 'react';
import PropTypes from 'prop-types';

import { Box, Stack, useTheme, CardMedia, Typography, useMediaQuery } from '@mui/material';

import exclusiveimage from 'src/assets/other/imageExclusive.svg';

export default function MainSection({ courseDetails }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        backgroundColor: '#1A447B',
        width: '100%',
        minHeight: 304,
        height: 'auto',
        px: { xs: 2, sm: 4, md: 10 },
        py: { xs: 4, sm: 6, md: 7 },
      }}
    >
      <Stack
        direction={isMobile ? 'column' : 'row'}
        alignItems={isMobile ? 'flex-start' : 'center'}
        spacing={1}
        sx={{ width: { xs: '100%', md: '60%' } }}
      >
        {/* Title and Badge */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            flexWrap: 'wrap',
          }}
        >
          <Typography
            fontSize={{ xs: 20, sm: 22, md: 24 }}
            fontWeight={700}
            color="white"
            sx={{ mt: 1.5 }}
          >
            {courseDetails?.title}
          </Typography>

          {courseDetails?.is_exclusive && (
            <CardMedia
              component="img"
              alt="exclusive badge"
              src={exclusiveimage}
              sx={{
                width: '45px',
                height: 'auto',
                ml: 2,
                mt: { xs: 1, sm: 0 },
              }}
            />
          )}
        </Box>
      </Stack>

      {/* Description */}
      <Box sx={{ width: { xs: '100%', md: '60%' }, mt: 3 }}>
        <Typography
          fontSize={{ xs: 14, sm: 15 }}
          fontWeight={400}
          textAlign="justify"
          sx={{ color: '#FFFFFF' }}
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
