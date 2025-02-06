import React from 'react';
import PropType from 'prop-types';
// import parse from 'html-react-parser';

import { Box, Typography } from '@mui/material';

export default function CourseOverView({ highlights, learningOutcomes }) {
  return (
    <>
      <Typography fontSize={18} fontWeight={700} color="#212B36" pt="32px">
        Course overview
      </Typography>

      <Box sx={{ marginLeft: '20px' }}>
        <Typography fontSize={15} fontWeight={700} color="#212B36" pt="20px" mt="10px">
          Highlights
        </Typography>
        <Typography
          fontSize={15}
          fontWeight={400}
          color="#637381"
          pt="8px"
          width="95%"
          textAlign="justify"
        >
          {highlights}
        </Typography>

        <Typography fontSize={15} fontWeight={700} color="#212B36" pt="15px">
          Learning Outcome
        </Typography>
        <Typography
          fontSize={15}
          fontWeight={400}
          color="#637381"
          pt="8px"
          width="95%"
          textAlign="justify"
        >
          {learningOutcomes}
        </Typography>
      </Box>
    </>
  );
}

CourseOverView.propTypes = {
  highlights: PropType.any,
  learningOutcomes: PropType.any,
};
