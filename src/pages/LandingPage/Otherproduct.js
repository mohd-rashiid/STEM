import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import { useParams } from 'react-router';
import React, { useEffect } from 'react';
import 'slick-carousel/slick/slick-theme.css';
import { useDispatch, useSelector } from 'react-redux';

import { styled } from '@mui/material/styles';
import { Box, CardMedia, Typography } from '@mui/material';

import { getallotherproductpublic } from 'src/server/api/otherproduct';

import OtherProductForm from './Otherproductform';
import { useDevice } from '../../sections/landingPage/hooks/useResponsive';


const CustomDots = styled('ul')(({ theme }) => ({
  position: 'absolute',
  bottom: '25px',
  left: '53%',
  transform: 'translateX(-50%)',
  display: 'flex',
  gap: '1px',
  listStyle: 'none',
  padding: 0,
  margin: 0,
  zIndex: 1,
}));

const CustomDot = styled('li')(({ active }) => ({
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  backgroundColor: active ? '#FFA500' : 'rgba(128, 128, 128, 0.3)',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
}));

// const SpecialOfferBox = styled(Box)(({ theme }) => ({
//   background: 'linear-gradient(to right, #FA4415, #F5BE72)',
//   padding: '20px',
//   borderRadius: '15px',
//   textAlign: 'center',
//   width: '100%',
//   maxWidth: '600px',
//   margin: '0 auto 20px auto',
//   position: 'relative',

//   [theme.breakpoints.down('sm')]: {
//     padding: '15px',
//     maxWidth: '95%',
//   },
// }));

// const PriceCutBox = styled(Box)(({ theme }) => ({
//   backgroundColor: 'white',
//   borderRadius: '10px',
//   padding: '10px',
//   display: 'flex',
//   justifyContent: 'center',
//   alignItems: 'center',

//   [theme.breakpoints.down('sm')]: {
//     flexDirection: 'column',
//     padding: '8px',
//   },
// }));

// const Price = styled(Typography)(({ theme }) => ({
//   textDecoration: 'line-through',
//   color: 'gray',
//   marginRight: '10px',

//   [theme.breakpoints.down('sm')]: {
//     fontSize: '14px',
//   },
// }));

// const OfferPrice = styled(Typography)(({ theme }) => ({
//   color: '#AD2F0F',
//   fontWeight: 'bold',
//   fontSize: '30px',

//   [theme.breakpoints.down('sm')]: {
//     fontSize: '24px',
//   },
// }));

// const DiscountPercentage = styled(Typography)(({ theme }) => ({
//   color: 'green',
//   fontWeight: 'bold',
//   fontSize: '18px',
//   marginLeft: '20px',

//   [theme.breakpoints.down('sm')]: {
//     fontSize: '16px',
//     marginLeft: '0',
//     marginTop: '5px',
//   },
// }));

export default function Otherproduct() {
  const dispatch = useDispatch();
  const params = useParams();
console.log('params',params);

  

  const { alldatas } = useSelector((state) => ({
    loading: state.otherproducts.loading,
    error: state.otherproducts.error,
    alldatas: state.otherproducts.alldatas,
  }));

  const { isMobile } = useDevice();

  const formatedtitle = params?.title.replaceAll('-', ' ');

  useEffect(() => {
    if (formatedtitle) {
      const credentials = {
        title: formatedtitle,
        dispatch,
      };
      dispatch(getallotherproductpublic(credentials));
    }
  }, [dispatch, formatedtitle]);

  const carouselSettings = {
    dots: true,
    dotsClass: 'slick-dots custom-dots',
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    appendDots: (dots) => (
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

  const productData = alldatas;

  console.log('datas', productData);

  const slides = [
    '/assets/otherproduct/Background.png',
    'https://via.placeholder.com/1200x600?text=Slide+2',
    'https://via.placeholder.com/1200x600?text=Slide+3',
    'https://via.placeholder.com/1200x600?text=Slide+4',
  ];

  const bannerimages = isMobile
    ? productData?.app_banner_images || slides
    : productData?.web_banner_images || slides;

  const imageGallery = isMobile
    ? productData?.app_section_images || []
    : productData?.web_section_images || [];

  // function calculateDiscountPercentage(originalPrice, offerPrice) {
  //   return Math.round(((originalPrice - offerPrice) / originalPrice) * 100);
  // }

  return (
    <>
      {/* Carousel Section */}
      {bannerimages.length > 0 && (
        <div style={{ width: '100vw', overflow: 'hidden' }}>
          <Slider {...carouselSettings}>
            {bannerimages.map((item, key) => (
              <div key={key} className="image-mini-carousal" style={{ width: '100%' }}>
                <img
                  src={item}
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
      )}

      {/* Section with Heading and Paragraph */}
      <Box
        py="10px"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          color: '#fff',
          minHeight: '300px',
        }}
      >
        <Typography variant="h4" sx={{ marginBottom: '20px' }}>
          {productData?.title || 'Title Goes Here'}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            maxWidth: '600px',
            lineHeight: '1.6',
            fontSize: { xs: '16px', md: '18px', lg: '20px' },
            padding: '10px',
          }}
        >
          {productData?.description ||
            'Our platform offers a wide range of courses tailored to help you achieve your career and personal development goals. Whether you’re looking to master a new skill, gain a certification, or explore a hobby, we’ve got you covered.'}
        </Typography>
      </Box>

      {/* New Section for Dynamic Images */}
      {imageGallery.length > 0 && (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'center',
            marginTop: '20px',
            width: '100%',
          }}
        >
          {imageGallery.map((img, index) => (
            <Box
              key={index}
              sx={{
                width: '100vw',
                maxWidth: '1200px',
                overflow: 'hidden',
              }}
            >
              <CardMedia
                component="img"
                src={img}
                alt={`Gallery Image ${index + 1}`}
                style={{
                  width: '100vw',
                  height: 'auto',
                  objectFit: 'cover',
                }}
              />
            </Box>
          ))}
        </Box>
      )}

      {/* New Special Offer Section */}
      {/* {productData && productData.is_payment_required && (
        <SpecialOfferBox>
          <Typography variant="h5" sx={{ color: '#fff', marginBottom: '10px' }}>
            SPECIAL OFFER
          </Typography>
          <PriceCutBox display="flex" justifyContent="center" alignItems="center">
            <Price variant="body1">{`₹${productData.price}`}</Price>
            <OfferPrice>{`₹${productData.offer_price}`}</OfferPrice>
            <DiscountPercentage>
              {`Save ${calculateDiscountPercentage(productData.price, productData.offer_price)}%`}
            </DiscountPercentage>
          </PriceCutBox>
        </SpecialOfferBox>
      )} */}

      {/* Form Component */}
      {productData.form_data_fields && (
        <OtherProductForm
          formFieldss={productData.form_data_fields}
          offerAmount={productData.is_payment_required ? productData.offer_price : undefined}
          produtid={productData._id}
        />
      )}

     
    </>
  );
}
