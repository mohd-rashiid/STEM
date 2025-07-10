import React from 'react';
import Slider from 'react-slick';
import propTypes from 'prop-types';
import { Box, Container } from '@mui/material';
import YouTube from 'react-youtube';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useDevice } from '../hooks/useResponsive';

VideoCarousel.propTypes = {
  videoId: propTypes.string,
  videoId2: propTypes.string,
  videoId3: propTypes.string,
  videoId4: propTypes.string,
};

// Define prop types for custom arrows
const CustomArrowPropTypes = {
  onClick: propTypes.func.isRequired,
};

const CustomPrevArrow = (props) => {
  const { onClick } = props;
  return (
    <Box
      className="arrow arrow-left"
      role="button"
      tabIndex="0"
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onClick();
      }}
      sx={{
        position: 'absolute',
        left: -30,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1,
        cursor: 'pointer',
        color: 'primary.main',
        '&:hover': {
          color: 'primary.dark',
        },
      }}
    >
      <ChevronLeftIcon fontSize="large" />
    </Box>
  );
};

CustomPrevArrow.propTypes = CustomArrowPropTypes;

const CustomNextArrow = (props) => {
  const { onClick } = props;
  return (
    <Box
      className="arrow arrow-right"
      role="button"
      tabIndex="0"
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onClick();
      }}
      sx={{
        position: 'absolute',
        right: -30,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1,
        cursor: 'pointer',
        color: 'primary.main',
        '&:hover': {
          color: 'primary.dark',
        },
      }}
    >
      <ChevronRightIcon fontSize="large" />
    </Box>
  );
};

CustomNextArrow.propTypes = CustomArrowPropTypes;

export default function VideoCarousel({ videoId, videoId2, videoId3 }) {
  const { isMobile, isTablet } = useDevice();
  const screenWidth = window.innerWidth;

  // Common YouTube options
  const youtubeOpts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
    },
  };

  // Carousel settings for different screen sizes
  const getCarouselSettings = () => {
    if (isMobile) {
      return {
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        prevArrow: <CustomPrevArrow onClick={() => {}} />,
        nextArrow: <CustomNextArrow onClick={() => {}} />,
      };
    }
    if (isTablet || screenWidth <= 1024) {
      return {
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: true,
        prevArrow: <CustomPrevArrow onClick={() => {}} />,
        nextArrow: <CustomNextArrow onClick={() => {}} />,
      };
    }
    return {
      dots: false,
      infinite: true,
      speed: 300,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      prevArrow: <CustomPrevArrow onClick={() => {}} />,
      nextArrow: <CustomNextArrow onClick={() => {}} />,
    };
  };

  const videoCarouselItems = [
    { id: videoId },
    { id: videoId2 },
    { id: videoId3 },
    { id: videoId },
    { id: videoId2 },
  ].filter((item) => item.id);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box
        sx={{
          position: 'relative',
          '& .slick-slide': {
            px: 2,
            boxSizing: 'border-box',
          },
          '& .slick-list': {
            mx: -2,
          },
        }}
      >
        <Slider {...getCarouselSettings()}>
          {videoCarouselItems.map((item, index) => (
            <Box
              key={index}
              sx={{
                px: 1,
                height: '100%',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  paddingBottom: '56.25%',
                  height: 0,
                  overflow: 'hidden',
                  borderRadius: 2,
                  // boxShadow: 3,
                  '& iframe': {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                  },
                }}
              >
                <YouTube
                  videoId={item.id}
                  opts={youtubeOpts}
                  onReady={(event) => event.target.pauseVideo()}
                />
              </Box>
            </Box>
          ))}
        </Slider>
      </Box>
    </Container>
  );
}
