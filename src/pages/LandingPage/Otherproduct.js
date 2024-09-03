import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';

import 'slick-carousel/slick/slick-theme.css';

import { styled } from '@mui/material/styles';
import { useDevice } from '../../sections/landingPage/hooks/useResponsive';

const slides = [
  { id: 1, image: '/assets/otherproduct/Background.png' },
  { id: 2, image: 'https://via.placeholder.com/1200x600?text=Slide+2' },
  { id: 3, image: 'https://via.placeholder.com/1200x600?text=Slide+3' },
  { id: 4, image: 'https://via.placeholder.com/1200x600?text=Slide+4' },
];

const CustomDots = styled('ul')(({ theme }) => ({
  position: 'absolute',
  bottom: '10px', // Position the dots at the bottom
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  gap: '5px',
  listStyle: 'none',
  padding: 0,
  margin: 0,
  zIndex: 1, // Ensure dots are above other content
}));

const CustomDot = styled('li')(({ active }) => ({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  backgroundColor: active ? '#FFA500' : 'rgba(0, 0, 0, 0.3)',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
}));

export default function Otherproduct() {
  const { isMobile } = useDevice();

  const carouselSettings = {
    dots: true,
    dotsClass: 'slick-dots custom-dots', // Use custom dots class
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow: 1, // Show only one slide at a time
    slidesToScroll: 1, // Scroll one slide at a time
    appendDots: dots => (
      <CustomDots>
        {dots.map((dot, index) => (
          <CustomDot key={index} active={dot.props.className.includes('slick-active')}>
            {dot}
          </CustomDot>
        ))}
      </CustomDots>
    ),
    customPaging: () => <div />, 
    arrows: false, 
  };

  return (
    <div style={{ width: '100vw', overflow: 'hidden' }}>
      <Slider {...carouselSettings}>
        {slides.map((item, key) => (
          <div key={key} className="image-mini-carousal" style={{ width: '100%' }}>
            <img
              src={item.image}
              alt={`Slide ${key + 1}`}
              style={{
                objectFit: 'cover',
                width: '100%', 
                height: isMobile ? '200px' : '400px', 
                
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}



















































































































































































































































// import React, { useState, useEffect, useCallback } from 'react';

// import { Box, Typography } from '@mui/material';

// const slides = [
//   { id: 1, image: '/assets/otherproduct/Background.png' },
//   { id: 2, image: 'https://via.placeholder.com/1200x600?text=Slide+2' },
//   { id: 3, image: 'https://via.placeholder.com/1200x600?text=Slide+3' },
//   { id: 4, image: 'https://via.placeholder.com/1200x600?text=Slide+4' },
// ];

// const extendedSlides = [...slides, slides[0]];

// export default function Otherproduct() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isTransitioning, setIsTransitioning] = useState(true);

//   const handleNextSlide = useCallback(() => {
//     if (currentSlide < slides.length) {
//       setCurrentSlide((prevSlide) => prevSlide + 1);
//     } else {
//       setIsTransitioning(false);
//       setCurrentSlide(0);
//       setTimeout(() => {
//         setIsTransitioning(true);
//       }, 50);
//     }
//   }, [currentSlide]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       handleNextSlide();
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [handleNextSlide]);

//   return (
//     <Box>
//       {/* Carousel Section */}
//       <Box
//         sx={{
//           position: 'relative',
//           width: '100%',
//           maxWidth: '100vw',
//           margin: 'auto',
//           height: { xs: '200px', md: '300px', lg: '400px' },
//           overflow: 'hidden',
//         }}
//       >
//         <Box
//           sx={{
//             display: 'flex',
//             transition: isTransitioning ? 'transform 1s ease-in-out' : 'none',
//             transform: `translateX(-${currentSlide * 100}%)`,
//           }}
//         >
//           {extendedSlides.map((slide, index) => (
//             <Box
//               key={index}
//               component="img"
//               src={slide.image}
//               alt={`Slide ${slide.id}`}
//               sx={{
//                 minWidth: '100%',
//                 height: '100%',
//                 objectFit: 'cover',
//               }}
//             />
//           ))}
//         </Box>

//         <Box
         
//           sx={{
//             position: 'absolute',
//             bottom: '20px',
//             left: '35px',
//             display: 'flex',
//             flexDirection: 'row',
//             gap: '10px',
//           }}
//         >
//           {slides.map((slide, index) => (
//             <Box
//               key={slide.id}
//               sx={{
//                 width: '10px',
//                 height: '10px',
//                 borderRadius: '50%',
//                 backgroundColor:
//                   index === currentSlide ? '#FFA500' : 'rgba(128, 128, 128, 0.3)',
//                 cursor: 'pointer',
//               }}
//               onClick={() => {
//                 setCurrentSlide(index);
//                 setIsTransitioning(true);
//               }}
//             />
//           ))}
//         </Box>
//       </Box>

//       {/* New Section with Heading and Paragraph */}
//       <Box
//          py= '10px'
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//           alignItems: 'center',
//           textAlign: 'center',
         
//           color: '#fff',
//           minHeight: '300px', 
//         }}
//       >
//         <Typography variant="h4" sx={{ marginBottom: '20px' }}>
//         Title Goes here
//         </Typography>
//         <Typography
//           variant="body1"
//           sx={{
//             maxWidth: '600px',
//             lineHeight: '1.6',
//             fontSize: { xs: '16px', md: '18px', lg: '20px' },
//           }}
//         >
//           Your paragraph content goes here. On larger screens, this paragraph
//           will span up to three lines. The content is centered both vertically and
//           horizontally to create a balanced design.
//         </Typography>
//       </Box>
//     </Box>
//   );
// }
