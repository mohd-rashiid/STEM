import React from 'react';
import PropTypes from 'prop-types';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Button, Typography, useMediaQuery } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';
import Carousel from 'src/components/carousel';

// import TextMaxLine from 'src/components/text-max-line';

const defaultColors = {
  stem_blue: '#1976d2',
  white: '#ffffff',
  grey: {
    100: '#f5f5f5',
  },
};

let colors = defaultColors;
try {
  import('src/theme/colors').then((importedColors) => {
    colors = importedColors.default || importedColors || defaultColors;
  });
} catch (e) {
  colors = defaultColors;
}

function CourseCategories({
  list,
  selectedCourseCategory,
  setSelectedCourseCategory,
  sx,
  ...other
}) {
  // const isSmallScreen = useResponsive('down', 'sm');
  // const isMediumScreen = useResponsive('down', 'md');

  const modifiedList = [
    {
      title: 'All',
      _id: 1,
    },
    ...list,
  ];

  const isNarrowScreen = useMediaQuery('(max-width:1500px)');

  // Always split into exactly two rows
  const halfLength = Math.ceil(modifiedList.length / 2);
  const firstHalf = modifiedList.slice(0, halfLength);
  const secondHalf = modifiedList.slice(halfLength);

  // Calculate items per row based on screen size
  // let itemsPerRow;
  // if (isSmallScreen) {
  //   itemsPerRow = 2;
  // } else if (isMediumScreen) {
  //   itemsPerRow = 4;
  // } else {
  //   itemsPerRow = 6;
  // }

  const carouselRef1 = React.useRef(null);
  const carouselRef2 = React.useRef(null);

  const carouselSettings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    // slidesToShow: Math.min(itemsPerRow, firstHalf.length),
    // slidesToScroll: Math.min(2, firstHalf.length),
    // variableWidth: false,
    slidesToShow: 1, // Needed when using variableWidth
    slidesToScroll: 1,
    centerMode: false, // centers current visible slide
    variableWidth: true, // allows fit-content width
    swipeToSlide: true,
  };

  const isDragging = useBoolean(false);

  const handlePrev = () => {
    carouselRef1.current?.slickPrev();
    carouselRef2.current?.slickPrev();
  };

  const handleNext = () => {
    carouselRef1.current?.slickNext();
    carouselRef2.current?.slickNext();
  };

  // const showArrows = firstHalf.length > itemsPerRow || secondHalf.length > itemsPerRow;
  console.log(isNarrowScreen);
  return (
    <Box sx={{ py: 2, position: 'relative', ...sx, px: isNarrowScreen && 8 }} {...other}>
      {/* {showArrows && ( */}
      <>
        <Box
          onClick={handlePrev}
          sx={{
            position: 'absolute',
            left: 35,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 110,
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
          <ArrowBackIosNewIcon sx={{ fontSize: 'medium', color: colors.stem_blue }} />
        </Box>

        <Box
          onClick={handleNext}
          sx={{
            position: 'absolute',
            right: 23,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 110,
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
          <ArrowForwardIosIcon sx={{ fontSize: 'medium', color: colors.stem_blue }} />
        </Box>
      </>
      {/* )} */}

      {/* First Row */}
      {/* <Box sx={{ mb: 2 }}>
        <Carousel
          ref={carouselRef1}
          {...carouselSettings}
          beforeChange={() => isDragging.onTrue()}
          afterChange={() => isDragging.onFalse()}
          
        >
          {firstHalf.map((item) => (
            <Box key={item._id} sx={{ px: 1, width: 'fit-content' }}>
              <CourseCategoryItem
                item={item}
                selectedLabModel={selectedCourseCategory}
                onClick={() => !isDragging.value && setSelectedCourseCategory(item)}
              />
            </Box>
          ))}
        </Carousel>
      </Box> */}
      <Box
        sx={{
          width:  '100%',
          mb: 2,
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ maxWidth: 1000, width:  '100%' }}>
          <Carousel
            ref={carouselRef1}
            {...carouselSettings}
            beforeChange={() => isDragging.onTrue()}
            afterChange={() => isDragging.onFalse()}
            sx={{
              '.slick-track': {
                display: 'flex !important',
              },
              '.slick-list': {
                overflow: 'hidden',
                width: '100%',
              },
            }}
          >
            {firstHalf.map((item, index) => (
              <Box
                key={`${item._id}-${index}`}
                className={item.title === 'All' ? 'all-item' : ''}
                sx={{ px: 1, width: 'fit-content' }}
              >
                <CourseCategoryItem
                  item={item}
                  selectedLabModel={selectedCourseCategory}
                  onClick={() => !isDragging.value && setSelectedCourseCategory(item)}
                />
              </Box>
            ))}
          </Carousel>
        </Box>
      </Box>

      {/* Second Row - Always rendered to maintain layout */}
      <Box
        sx={{
          width:  '100%',
          mb: 2,
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ maxWidth: 1000, width:  '100%' }}>
          {' '}
          <Carousel
            ref={carouselRef2}
            {...carouselSettings}
            beforeChange={() => isDragging.onTrue()}
            afterChange={() => isDragging.onFalse()}
          >
            {secondHalf.map((item, index) => (
              <Box
                key={`${item._id}-${index}`}
                // className={item.title === 'All' ? 'all-item' : ''}
                sx={{ px: 1, width: 'fit-content' }}
              >
                <CourseCategoryItem
                  item={item}
                  selectedLabModel={selectedCourseCategory}
                  onClick={() => !isDragging.value && setSelectedCourseCategory(item)}
                />
              </Box>
            ))}
          </Carousel>
        </Box>
      </Box>
    </Box>
  );
}

function CourseCategoryItem({ item, selectedLabModel, onClick }) {
  const check = selectedLabModel?._id === item?._id;
  const mobile = useResponsive('down', 'md');

  return (
    <Paper sx={{ mr: 1, display: 'inline-block', width: 'fit-content' }}>
      <Button
        variant={check ? 'contained' : 'outlined'}
        size="medium"
        color={check ? 'info' : 'inherit'}
        sx={{
          px: mobile ? 0 : 2,
          height: 43,
          minWidth: 100,
          backgroundColor: check ? '#1A447B' : '',
          color: check ? '' : '#1A447B',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          '&:hover': {
            backgroundColor: check ? colors.stem_blue : colors.grey?.[100] || '#f5f5f5',
          },
        }}
        onClick={onClick}
      >
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
          {item?.title}
        </Typography>
      </Button>
    </Paper>
  );
}

CourseCategories.propTypes = {
  selectedCourseCategory: PropTypes.object,
  setSelectedCourseCategory: PropTypes.func,
  list: PropTypes.array.isRequired,
  sx: PropTypes.object,
};

CourseCategoryItem.propTypes = {
  selectedLabModel: PropTypes.object,
  onClick: PropTypes.func.isRequired,
  item: PropTypes.object.isRequired,
};

export default React.memo(CourseCategories);
