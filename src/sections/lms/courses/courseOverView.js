import React from 'react';
import PropType from 'prop-types';
import parse from 'html-react-parser';

import { Box, Typography } from '@mui/material';

export default function CourseOverView({ highlights, learningOutcomes }) {
  // const theme = useTheme();
  // const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        px: { xs: 2, sm: 4, md: 6 }, // Horizontal padding responsive
        py: { xs: 2, sm: 3 },       // Vertical padding for separation
      }}
    >
      <Typography
        fontSize={{ xs: 16, sm: 17, md: 18 }}
        fontWeight={700}
        color="#212B36"
        pt={{ xs: 1, md: 3 }}
        mb={{ xs: 2, md: 2.5 }}
      >
        Course overview
      </Typography>

      {/* Highlights Section */}
      <Box mb={{ xs: 3, sm: 4 }}>
        <Typography
          fontSize={{ xs: 14, sm: 15 }}
          fontWeight={700}
          color="#212B36"
          mb={1}
        >
          Highlights
        </Typography>

        {highlights && (
          <Typography
            fontSize={{ xs: 13.5, sm: 14.5 }}
            fontWeight={400}
            color="#637381"
            textAlign="justify"
            sx={{ width: '100%' }}
          >
            {parse(highlights)}
          </Typography>
        )}
      </Box>

      {/* Learning Outcome Section */}
      <Box>
        <Typography
          fontSize={{ xs: 14, sm: 15 }}
          fontWeight={700}
          color="#212B36"
          mb={1}
        >
          Learning Outcome
        </Typography>

        {learningOutcomes && (
          <Typography
            fontSize={{ xs: 13.5, sm: 14.5 }}
            fontWeight={400}
            color="#637381"
            textAlign="justify"
            component="div"
            sx={{
              width: '100%',
              '& p': {
                margin: '4px 0',
              },
            }}
          >
            {parse(learningOutcomes.replace(/<p>/g, '<p>• '))}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

CourseOverView.propTypes = {
  highlights: PropType.any,
  learningOutcomes: PropType.any,
};
