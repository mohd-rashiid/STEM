import PropTypes from 'prop-types';
import { useEffect, React } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, CardMedia, Stack, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { getallotherproductpublic } from 'src/server/api/otherProduct';

// import whatsapp from 'src/assets/other/Whatsapp2.svg';
import whatsappSticky from 'src/assets/other/WhatsappSticky.jpeg';

function WhatsappIcon({ link, isWeb }) {
  const dispatch = useDispatch();
  const params = useParams();
  const { fbq } = window;

  const { otherProductData } = useSelector((state) => ({
    otherProductData: state.otherProducts.alldatas,
  }));

  // console.log(otherProductData);

  const formatedtitle = params?.title?.replaceAll('-', ' ');

  useEffect(() => {
    if (formatedtitle) {
      dispatch(getallotherproductpublic({ title: formatedtitle, dispatch }));
    }
  }, [dispatch, formatedtitle]);

  // Check if the current route is /page/{title}
  const isPageRoute = !!params?.title;

  // const handleWhatsAppClick = (e) => {
  //   const Newlink = otherProductData?.cta_action_mobile?.link;

  //   // prevent blank tab if link is missing
  //   if (!Newlink) {
  //     e.preventDefault();
  //     console.warn('⚠️ WhatsApp link missing, click ignored');
  //     return;
  //   }

  //   // fire pixel event only if valid link exists
  //   if (window.fbq) {
  //     window.fbq('track', 'ClickWhatsAppSticky', {
  //       title: formatedtitle,
  //       link: Newlink,
  //     });
  //   }
  // };
  // Define this function inside your component
  const handleButtonClick = (e) => {
    e.stopPropagation(); // prevent bubbling
    // ...
    // Fire Facebook Pixel event
    if (typeof fbq === 'function') {
      fbq('track', 'Lead', {
        value: 0,
        currency: 'INR',
      });

      console.log('Facebook Pixel Lead event triggered.');
    } else {
      console.warn('Facebook Pixel (fbq) is not available.');
    }

    // Open the link if valid
    const newlink = otherProductData?.cta_action_mobile?.link;
    if (newlink && newlink.trim() !== '') {
      window.open(newlink, '_blank', 'noopener,noreferrer');
    } else {
      console.log('No valid link available');
    }
  };

  // If we're on /page/{title} and payment is required, show sticky image
  if (!isWeb && isPageRoute && otherProductData?.cta_action_mobile?.url) {
    return (
      <Box sx={{ width: '100%' }} position="fixed" bottom={isWeb ? 100 : 0} right={isWeb ? 50 : 0}>
        {/* <a
          target="_blank"
          // onClick={handleWhatsAppClick}
          // href={otherProductData?.cta_action_mobile?.link}
          href={otherProductData?.cta_action_mobile?.link || '#'}
          style={{ textDecoration: 'none' }}
          rel="noreferrer"
        >
          <Stack direction="row" spacing={1} alignItems="center" width="100%">
            <CardMedia
              component="img"
              src={otherProductData?.cta_action_mobile?.url || whatsappSticky}
              loading="eager"
              alt="whatsapp"
              sx={{ objectFit: 'contain', width: '100%', height: '100%' }}
            />
          </Stack>
        </a> */}
        <Button onClick={handleButtonClick} sx={{ p: 0, minWidth: 0 }}>
          <CardMedia
            component="img"
            src={otherProductData?.cta_action_mobile?.url || whatsappSticky}
            alt="whatsapp"
            sx={{ objectFit: 'contain', width: '100%', height: '100%' }}
          />
        </Button>
      </Box>
    );
  }

  // Otherwise, show default green WhatsApp button
  return (
    <Box
      sx={{ backgroundColor: '#25d366', borderRadius: 50 }}
      position="fixed"
      bottom={isWeb ? 100 : 65}
      right={isWeb ? 50 : 20}
    >
      <a
        target="_blank"
        href={`https://api.whatsapp.com/send?phone=${link}&text=Hi`}
        style={{ textDecoration: 'none' }}
        rel="noreferrer"
      >
        <Stack direction="row" spacing={1} alignItems="center" px={1.5} py={0.8}>
          <WhatsAppIcon sx={{ color: 'white' }} fontSize="large" />
          <Typography variant="subtitle1" color="white">
            Chat With Us
          </Typography>
        </Stack>
      </a>
    </Box>
  );
}

WhatsappIcon.propTypes = {
  link: PropTypes.any,
  isWeb: PropTypes.any,
};

export default WhatsappIcon;
