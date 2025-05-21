import React from 'react';
import PropTypes from 'prop-types';

import {
  Box,
  Stack,
  useTheme,
  CardMedia,
  Container,
  Typography,
  useMediaQuery,
} from '@mui/material';

import exclusiveimage from 'src/assets/other/imageExclusive.svg';

export default function MainSection({ school, courseDetails }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  console.log('school', school);

  return (
    <Box
      sx={{
        m: school ? 3 : 0,
        borderRadius: school ? 2 : 0,
        backgroundColor: '#1A447B',
        width: '100%',
        minHeight: 304,
        height: 'auto',
        py: 7,
      }}
    >
      <Container maxWidth="xl" component="main">
        <Stack direction="row" alignItems="center" spacing={1} sx={{ width: '60%' }}>
          {/* Title and Badge in the same Box */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <Typography fontSize={24} fontWeight={700} color="white" sx={{ mt: 1.5 }}>
              {courseDetails?.title}
            </Typography>

            {courseDetails?.is_exclusive && (
              <CardMedia
                component="img"
                alt="exclusive badge"
                src={exclusiveimage}
                sx={{
                  width: '55px',
                  height: 'auto',
                  ml: 2,
                }}
              />
            )}
          </Box>
        </Stack>

        {/* Description directly under the title, no extra space */}
        <Box sx={{ width: isMobile ? '100%' : '60%', mb: 2 }}>
          <Typography
            fontSize={15}
            fontWeight={400}
            textAlign="justify"
            sx={{ mt: '30px', color: '#FFFFFF' }}
          >
            {courseDetails?.description}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

MainSection.propTypes = {
  courseDetails: PropTypes.any,
  school: PropTypes.string,
};
