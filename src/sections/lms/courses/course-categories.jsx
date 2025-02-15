import React from 'react';
import PropTypes from 'prop-types';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Button, Typography } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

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

  let carouselRef1 = null;
  let carouselRef2 = null;

  const carouselSettings = {
    slidesToShow: itemsPerRow,
    arrows: false,
    infinite: true,
    slidesToScroll: 5,
    autoplay: true, // Enable autoplay
    autoplaySpeed: 3000, // Set autoplay speed to 3 seconds
    variableWidth: false,
    centerMode: true,
    centerPadding: '60px',
  };

  return (
    <Box sx={{ py: 2, ...sx }} {...other} position="relative">
      {/* First Carousel */}
      <Box sx={{ position: 'relative', mb: 2 }}>
        <ArrowBackIosNewIcon
          onClick={() => carouselRef1?.slickPrev()}
          sx={{
            position: 'absolute',
            left: -30, // Increased space
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            cursor: 'pointer',
            fontSize: 'small',
          }}
        />
        <Carousel
          // eslint-disable-next-line no-return-assign
          ref={(slider) => (carouselRef1 = slider)}
          {...carouselSettings}
        >
          {firstHalf.map((item) => (
            <Box key={item._id} sx={{ px: 1, width: `calc(60% / ${itemsPerRow})` }}>
              {' '}
              {/* Decreased width */}
              <CourseCategoryItem
                onClick={() => setSelectedCourseCategory(item)}
                selectedLabModel={selectedCourseCategory}
                item={item}
              />
            </Box>
          ))}
        </Carousel>
        <ArrowForwardIosIcon
          onClick={() => carouselRef1?.slickNext()}
          sx={{
            position: 'absolute',
            right: -30, // Increased space
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            cursor: 'pointer',
            fontSize: 'small',
          }}
        />
      </Box>

      {/* Second Carousel */}
      <Box sx={{ position: 'relative' }}>
        <ArrowBackIosNewIcon
          onClick={() => carouselRef2?.slickPrev()}
          sx={{
            position: 'absolute',
            left: -30, // Increased space
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            cursor: 'pointer',
            fontSize: 'small',
          }}
        />
        <Carousel
          // eslint-disable-next-line no-return-assign
          ref={(slider) => (carouselRef2 = slider)}
          {...carouselSettings}
        >
          {secondHalf.map((item) => (
            <Box key={item._id} sx={{ px: 1, width: `calc(60% / ${itemsPerRow})` }}>
              {' '}
              {/* Decreased width */}
              <CourseCategoryItem
                onClick={() => setSelectedCourseCategory(item)}
                selectedLabModel={selectedCourseCategory}
                item={item}
              />
            </Box>
          ))}
        </Carousel>
        <ArrowForwardIosIcon
          onClick={() => carouselRef2?.slickNext()}
          sx={{
            position: 'absolute',
            right: -30, // Increased space
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            cursor: 'pointer',
            fontSize: 'small',
          }}
        />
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
        width: '100%', // Ensure the item takes the full width of its container
      }}
    >
      <Button
        fullWidth
        variant={check ? 'contained' : 'outlined'}
        size="medium"
        color={check ? 'info' : 'inherit'}
        sx={{
          px: mobile ? 0 : 2,
          height: 40, // Decreased height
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
