import React from 'react';
import PropType from 'prop-types';
// import parse from 'html-react-parser';
import parse from 'html-react-parser';

import { Box, Typography } from '@mui/material';

export default function CourseOverView({ highlights, learningOutcomes }) {
  console.log(learningOutcomes);
  return (
    <>
      <Typography fontSize={18} fontWeight={700} color="#212B36" pt="32px">
        Course overview
      </Typography>

      <Box sx={{ marginLeft: '20px' }}>
        <Typography fontSize={15} fontWeight={700} color="#212B36" pt="20px" mt="10px">
          Highlights
        </Typography>
        {highlights && (
          <Typography
            fontSize={15}
            fontWeight={400}
            color="#637381"
            pt="8px"
            width="95%"
            textAlign="justify"
          >
            {parse(highlights)}
          </Typography>
        )}

        <Typography fontSize={15} fontWeight={700} color="#212B36" pt="15px">
          Learning Outcome
        </Typography>
        {learningOutcomes && (
          <Typography
            fontSize={15}
            fontWeight={400}
            color="#637381"
            pt="3px"
            ml={1}
            width="95%"
            textAlign="justify"
            component="div" 
            sx={{
              '& p': {
                margin: '4px 0', 
              },
            }}
          >
            {parse(learningOutcomes.replace(/<p>/g, '<p>• '))}
          </Typography>
        )}
      </Box>
    </>
  );
}

CourseOverView.propTypes = {
  highlights: PropType.any,
  learningOutcomes: PropType.any,
};
