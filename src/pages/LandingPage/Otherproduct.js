import Slider from 'react-slick';
import parse from 'html-react-parser';
import 'slick-carousel/slick/slick.css';
import { useRef, useEffect } from 'react';
import 'slick-carousel/slick/slick-theme.css';
import { useParams, useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { styled } from '@mui/material/styles';
import { Box, Stack, CardMedia, Container, Typography } from '@mui/material';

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
  const formRef = useRef(null);

  const path = useLocation();
  const query = path.search;

  const refId = query.split('?ref_id=')[1]?.split('&')[0];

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

  const description = productData?.description;

  const handleBanner = () => {
    if (isMobile) {
      return productData?.app_banner_images;
    }
    return productData?.web_banner_images;
  };

  const handleSection = () => {
    if (isMobile) {
      return productData?.app_section_images;
    }
    return productData?.web_section_images;
  };

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Carousel Section */}
      {handleBanner()?.length > 0 && (
        <Stack sx={{ overflow: 'hidden' }}>
          <Slider {...carouselSettings}>
            {handleBanner()?.map((item, key) => (
              <Box
                key={key}
                className="image-mini-carousal"
                sx={{ width: '100%', cursor: 'pointer' }}
                onClick={scrollToForm}
              >
                <CardMedia
                  component="img"
                  src={item?.url}
                  alt=""
                  sx={{
                    objectFit: 'cover',
                    // width: '100vw',
                    aspectRatio: isMobile ? 1 / 1 : 16 / 5,
                  }}
                />
              </Box>
            ))}
          </Slider>
        </Stack>
      )}

      <Container maxWidth="xl" sx={{ my: 6 }}>
        <Stack my={4} px={4}>
          <Typography textAlign="center" variant="h3" color="white">
            {productData?.title}
          </Typography>
          <Box color="white" width="100%">
            {description ? parse(String(description)) : ''}
          </Box>
        </Stack>

        <Stack mb={6}>
          {handleSection()?.length > 0 && (
            <>
              {handleSection()?.map((img, index) => (
                <CardMedia
                  component="img"
                  src={img?.url}
                  alt=""
                  style={{
                    objectFit: 'contain',
                  }}
                />
              ))}
            </>
          )}
        </Stack>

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
        {productData?.form_data_fields?.length > 0 && (
          <Box ref={formRef}>
            <OtherProductForm
              formFields={productData.form_data_fields}
              offerAmount={productData.is_payment_required ? productData.offer_price : undefined}
              productId={productData._id}
              isPaymentRequired={productData.is_payment_required}
              refId={refId}
            />
          </Box>
        )}
      </Container>
    </>
  );
}
