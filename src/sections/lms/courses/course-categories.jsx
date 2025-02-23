import React from 'react';
import PropTypes from 'prop-types';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Button, Typography } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import { useBoolean } from 'src/hooks/use-boolean';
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

  const carouselRef1 = React.useRef(null);
  const carouselRef2 = React.useRef(null);

  const carouselSettings = {
    slidesToShow: itemsPerRow,
    arrows: false,
    infinite: true,
    slidesToScroll: 5,
    autoplay: false,
    autoplaySpeed: 3000,
    variableWidth: false,
    centerMode: false,
    centerPadding: '60px',
  };

  const isDragging = useBoolean(false);

  const handlePrev = () => {
    carouselRef1.current.slickPrev();
    carouselRef2.current.slickPrev();
  };

  const handleNext = () => {
    carouselRef1.current.slickNext();
    carouselRef2.current.slickNext();
  };

  return (
    <Box sx={{ py: 2, ...sx }} {...other} position="relative">
      {/* Navigation Buttons */}
      <Box
        onClick={handlePrev}
        sx={{
          position: 'absolute',
          left: -30,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'white',
          boxShadow: 2,
          borderRadius: '50%',
          width: 34,
          height: 34,
         
        }}
      >
        <ArrowBackIosNewIcon
          sx={{
            fontSize: 'medium',
            color: colors.stem_blue,
          }}
        />
      </Box>

      <Box
        onClick={handleNext}
        sx={{
          position: 'absolute',
          right: -30,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'white',
          boxShadow: 2,
          borderRadius: '50%',
          width: 34,
          height: 34,
          
        }}
      >
        <ArrowForwardIosIcon
          sx={{
            fontSize: 'medium',
            color: colors.stem_blue,
          }}
        />
      </Box>

      {/* First Carousel */}
      <Box sx={{ position: 'relative', mb: 2 }}>
        <Carousel
          ref={carouselRef1}
          {...carouselSettings}
          beforeChange={() => isDragging.onTrue()}
          afterChange={() => setTimeout(() => isDragging.onFalse(), 5000)}
        >
          {firstHalf.map((item) => (
            <Box key={item._id} sx={{ px: 1, width: `calc(100% / ${itemsPerRow})` }}>
              <CourseCategoryItem
                onClick={() => !isDragging.value && setSelectedCourseCategory(item)}
                selectedLabModel={selectedCourseCategory}
                item={item}
              />
            </Box>
          ))}
        </Carousel>
      </Box>

      {/* Second Carousel */}
      <Box sx={{ position: 'relative' }}>
        <Carousel ref={carouselRef2} {...carouselSettings}>
          {secondHalf.map((item) => (
            <Box key={item._id} sx={{ px: 1, width: `calc(100% / ${itemsPerRow})` }}>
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
        width: '100%',
      }}
    >
      <Button
        fullWidth
        variant={check ? 'contained' : 'outlined'}
        size="medium"
        color={check ? 'info' : 'inherit'}
        sx={{
          px: mobile ? 0 : 2,
          height: 40,
          backgroundColor: check ? colors.stem_blue : colors.white,
          color: check ? colors.white : colors.stem_blue,
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          whiteSpace: 'nowrap',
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
