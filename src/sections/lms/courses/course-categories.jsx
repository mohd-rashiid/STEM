import React from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Button, Typography } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { colors } from 'src/theme/colors';

import Carousel from 'src/components/carousel';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

function CourseCategories({
  title,
  subheader,
  list,
  selectedCourseCategory,
  setSelectedCourseCategory,
  sx,
  ...other
}) {
  const isSmallScreen = useResponsive('down', 'sm');

  const modifiedList = [
    {
      title: 'All',
      _id: 1,
    },
    ...list,
  ];

  const halfLength = Math.ceil(modifiedList.length / 2);
  const firstHalf = modifiedList.slice(0, halfLength);
  const secondHalf = modifiedList.slice(halfLength);

  const itemsPerRow = isSmallScreen ? 2 : 6;

  const carouselSettings = {
    slidesToShow: itemsPerRow,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    variableWidth: true, // Allow carousel items to have variable widths
  };

  return (
    <Box sx={{ py: 2, pr: 3, ...sx }} {...other} position="relative">
      <Box sx={{ mb: 2 }}>
        <Carousel {...carouselSettings}>
          {firstHalf.map((item) => (
            <Box key={item._id} sx={{ px: 1 }}>
              <CourseCategoryItem
                onClick={() => setSelectedCourseCategory(item)}
                selectedLabModel={selectedCourseCategory}
                item={item}
              />
            </Box>
          ))}
        </Carousel>
      </Box>

      <Box>
        <Carousel {...carouselSettings}>
          {secondHalf.map((item) => (
            <Box key={item._id} sx={{ px: 1 }}>
              <CourseCategoryItem
                onClick={() => setSelectedCourseCategory(item)}
                selectedLabModel={selectedCourseCategory}
                item={item}
              />
            </Box>
          ))}
        </Carousel>
      </Box>
    </Box>
  );
}

CourseCategories.propTypes = {
  selectedCourseCategory: PropTypes.object,
  setSelectedCourseCategory: PropTypes.func,
  list: PropTypes.array,
  subheader: PropTypes.string,
  sx: PropTypes.object,
  title: PropTypes.string,
};

export default React.memo(CourseCategories);

// ----------------------------------------------------------------------

function CourseCategoryItem({ item, selectedLabModel, onClick }) {
  const check = selectedLabModel?._id === item?._id;
  const mobile = useResponsive('down', 'md');

  return (
    <Paper
      sx={{
        mr: 1,
        position: 'relative',
        display: 'inline-block', 
        width: 'auto', 
      }}
    >
      <Button
        fullWidth
        variant={check ? 'contained' : 'outlined'}
        
        size="medium"
        color={check ? 'info' : 'inherit'}
        sx={{
          px: mobile ? 0 : 2, 
          height: 50, 
          backgroundColor: check ? colors.stem_blue : colors.white,
          color: check ? colors.white : colors.stem_blue,
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          whiteSpace: 'nowrap', // Prevent text from wrapping
        }}
        onClick={onClick}
      >
        <TextMaxLine variant="body2" line={2}>
          <Typography sx={{ fontWeight: 'bold' }}>{item?.title}</Typography>
        </TextMaxLine>
      </Button>
    </Paper>
  );
}

CourseCategoryItem.propTypes = {
  selectedLabModel: PropTypes.object,
  onClick: PropTypes.func,
  item: PropTypes.object,
};
