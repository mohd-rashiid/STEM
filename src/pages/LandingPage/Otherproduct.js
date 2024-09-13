import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import { useParams } from 'react-router';
import React, { useEffect } from 'react';
import 'slick-carousel/slick/slick-theme.css';
import { useDispatch, useSelector } from 'react-redux';

import { styled } from '@mui/material/styles';
import { Box, Stack, CardMedia, Typography } from '@mui/material';

import { getallotherproductpublic } from 'src/server/api/otherProduct';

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

export default function OtherProduct() {
  const dispatch = useDispatch();
  const params = useParams();

  const { alldatas } = useSelector((state) => ({
    loading: state.otherProducts.loading,
    error: state.otherProducts.error,
    alldatas: state.otherProducts.alldatas,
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

  const banners = isMobile
    ? productData?.app_banner_images || slides
    : productData?.web_banner_images || slides;

  const bannerimages = banners?.banners ?? slides;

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
        <Stack sx={{ overflow: 'hidden' }}>
          <Slider {...carouselSettings}>
            {bannerimages.map((item, key) => (
              <Box key={key} className="image-mini-carousal" sx={{ width: '100%' }}>
                <CardMedia
                  component="img"
                  src={item}
                  alt={`Slide ${key + 1}`}
                  sx={{
                    objectFit: 'cover',
                    // width: '100vw',
                    height: isMobile ? '200px' : '400px',
                  }}
                />
              </Box>
            ))}
          </Slider>
        </Stack>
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
      {productData?.form_data_fields && (
        <OtherProductForm
          formFields={productData?.form_data_fields}
          offerAmount={productData.is_payment_required ? productData.offer_price : undefined}
          productId={productData?._id}
          isPaymentRequired={productData?.is_payment_required}
        />
      )}
    </>
  );
}
