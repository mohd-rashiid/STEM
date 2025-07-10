import { Link } from 'react-router-dom';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// import XIcon from '@mui/icons-material/X';
import Container from '@mui/material/Container';
// import YouTubeIcon from '@mui/icons-material/YouTube';
// import FacebookIcon from '@mui/icons-material/Facebook';
// import LinkedInIcon from '@mui/icons-material/LinkedIn';
// import WhatsAppIcon from '@mui/icons-material/WhatsApp';
// import TelegramIcon from '@mui/icons-material/Telegram';
// import InstagramIcon from '@mui/icons-material/Instagram';
import {
  Box,
  Grid,
  List,
  Stack,
  ListItem,
  CardMedia,
  Typography,
  ListItemText,
} from '@mui/material';

import { getSettingsDetails } from 'src/server/api/settings';
import youtube from 'src/assets/icons/socialIcons/youtube.png';
import twitter from 'src/assets/icons/socialIcons/twitter.png';
import whatsapp from 'src/assets/icons/socialIcons/whatsapp.png';
import faceBook from 'src/assets/icons/socialIcons/facebook.png';
import telegram from 'src/assets/icons/socialIcons/telegram.png';
import linkedin from 'src/assets/icons/socialIcons/linkedin.png';
import instagram from 'src/assets/icons/socialIcons/instagram.png';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';

import MobileFooter from '../simple/MobileFooter';

// import { useDevice } from '../../hooks/useResponsive';

const Footer = () => {
  // const location = useLocation();
  const { isMobile } = useDevice();
  const dispatch = useDispatch();
  const { settingsDetails } = useSelector((state) => ({
    settingsDetails: state.settings.settingsDetails?.settings,
  }));

  const socialLinks = settingsDetails?.social_links;

  useEffect(() => {
    dispatch(getSettingsDetails({ dispatch }));
  }, [dispatch]);

  // console.log('data :', scrollValue);
  const footerCompanyItems = [
    {
      itemName: 'Course',
      link: '/robotics-ai-course',
    },
    {
      itemName: 'STEM Aptitude Test',
      link: '/stem-exam',
    },

    {
      itemName: 'STEM & Tinkering LAB',
      link: '/robotics-atl-tinkering-lab',
    },
    {
      itemName: 'STEM Facilitator',
      link: '/robotics-trainer ',
    },
  ];

  const footerQuickItems = [
    {
      itemName: 'About Us',
      link: '/aboutUs',
    },
    {
      itemName: 'Contact Us',
      link: '/contactUs',
    },

    {
      itemName: 'Terms & Conditions',
      link: '/terms&condition',
    },
    {
      itemName: 'Privacy & Policy',
      link: '/privacy&policy',
    },
  ];

  return (
    <>
      {isMobile ? (
        <>
          {' '}
          <MobileFooter company={footerCompanyItems} quick={footerQuickItems} />{' '}
        </>
      ) : (
        <>
          <footer
            style={{
              backgroundColor: '#1A1A1A',
              padding: '20px 0',
              color: '#FFF',
              border: '1px solid #212121',
            }}
          >
            <Container maxWidth="xl">
              <Grid container spacing={3}>
                {/* Company Info */}
                <Grid item xs={12} md={6}>
                  <Grid item className="">
                    <Box width={200}>
                      <img
                        className="footerlogo"
                        src="/assets/logo-black.png"
                        alt="Logo"
                        style={{
                          height: '80px',
                          width: '300px',
                          objectFit: 'contain',
                          marginLeft: -13,
                        }}
                      />
                      <ul style={{ paddingLeft: '0px' }}>
                        {/* <Typography sx={{ color: 'rgba(255, 255, 255, 0.40)' }}>
                          Be sure to take a look at
                          <br /> our Terms of Use and Privacy Policy
                        </Typography> */}
                        <br />
                        <Typography sx={{ color: '#d9cbcb' }}>
                          <a
                            style={{ color: '#d9cbcb', textDecoration: 'none' }}
                            href="tel:9400 451 133"
                          >
                            +91 9400 451 133
                          </a>
                          <br />
                          <a
                            target="_blank"
                            href="mailto:contact@stem-xpert.com"
                            style={{ color: '#d9cbcb', textDecoration: 'none' }}
                            rel="noreferrer"
                          >
                            contact@stem-xpert.com
                          </a>
                        </Typography>
                      </ul>
                    </Box>
                  </Grid>
                </Grid>

                {/* Quick Links */}
                <Grid item xs={12} md={2}>
                  <ul style={{ listStyleType: 'none', padding: 0, lineHeight: '30px', margin: 0 }}>
                    <List dense sx={{ fontSize: 18, fontWeight: 600 }}>
                      <Typography
                        sx={{
                          color: '#FFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          paddingBottom: '25px',
                          marginLeft: 2,
                        }}
                      >
                        Company
                      </Typography>
                      {footerCompanyItems?.map((item, key) => (
                        <Link style={{ textDecoration: 'none' }} key={key} to={item?.link}>
                          <ListItem
                            sx={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              justifyContent: 'flex-start',
                              paddingBottom: '13px',
                            }}
                          >
                            <ListItemText
                              className="footer-item"
                              sx={{ color: '#d9cbcb' }}
                              primary={item?.itemName}
                            />
                          </ListItem>
                        </Link>
                      ))}
                    </List>
                  </ul>
                </Grid>
                <Grid item xs={12} md={2}>
                  <ul style={{ listStyleType: 'none', padding: 0, lineHeight: '30px', margin: 0 }}>
                    <List dense sx={{ fontSize: 18, fontWeight: 600 }}>
                      <Typography
                        sx={{
                          color: '#FFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          paddingBottom: '25px',
                          marginLeft: 2,
                        }}
                      >
                        Quick Links
                      </Typography>
                      {footerQuickItems?.map((item, key) => (
                        <Link style={{ textDecoration: 'none' }} key={key} to={item?.link}>
                          <ListItem
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              paddingBottom: '13px',
                            }}
                          >
                            <ListItemText
                              className="footer-item"
                              sx={{ color: '#d9cbcb' }}
                              primary={item?.itemName}
                            />
                          </ListItem>
                        </Link>
                      ))}
                    </List>
                  </ul>
                </Grid>

                {/* Social Links */}
                <Grid item xs={12} md={2}>
                  <Typography
                    sx={{
                      marginTop: 1,
                      color: '#FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-start',
                      paddingBottom: '30px',
                    }}
                  >
                    Follow Us!
                  </Typography>
                  {/* <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    color: '#d9cbcb',
                  }}
                > */}
                  <Box
                    columnGap={1.7}
                    rowGap={2}
                    display="grid"
                    gridTemplateColumns={{
                      xs: `repeat(4, 1fr)`,
                      sm: `repeat(4, 1fr)`,
                      md: `repeat(4, 1fr)`,
                      lg: `repeat(5, 1fr)`,
                    }}
                  >
                    {socialLinks?.whatsapp_chanel && (
                      <a
                        href={socialLinks?.whatsapp_chanel}
                        target="_blank"
                        style={{ textDecoration: 'none', color: '#d9cbcb' }}
                        rel="noreferrer"
                      >
                        {/* <WhatsAppIcon
                          fontSize="large"
                          sx={{ color: '#25d366', borderRadius: '7px' }}
                        /> */}
                        <CardMedia
                          component="img"
                          src={whatsapp}
                          alt="whatsapp"
                          sx={{ width: 20, height: 20, mb: 1 }}
                        />
                      </a>
                    )}
                    {socialLinks?.instagram && (
                      <a
                        href={socialLinks?.instagram}
                        target="_blank"
                        style={{ textDecoration: 'none', color: '#d9cbcb' }}
                        rel="noreferrer"
                      >
                        {/* <InstagramIcon fontSize="large" className="instagram-gradient" /> */}
                        <CardMedia
                          component="img"
                          src={instagram}
                          alt="instagram"
                          sx={{ width: 20, height: 20, mb: 1 }}
                        />
                      </a>
                    )}
                    {socialLinks?.facebook && (
                      <a
                        href={socialLinks?.facebook}
                        target="_blank"
                        style={{ textDecoration: 'none', color: '#d9cbcb' }}
                        rel="noreferrer"
                      >
                        {/* <FacebookIcon
                          fontSize="large"
                          sx={{ color: '#316FF6', borderRadius: '7px' }}
                        /> */}
                        <CardMedia
                          component="img"
                          src={faceBook}
                          alt="facebook"
                          sx={{ width: 20, height: 20, mb: 1 }}
                        />
                      </a>
                    )}
                    {socialLinks?.youtube && (
                      <a
                        href={socialLinks?.youtube}
                        target="_blank"
                        style={{ textDecoration: 'none', color: '#d9cbcb' }}
                        rel="noreferrer"
                      >
                        {/* <YouTubeIcon
                          fontSize="large"
                          sx={{ color: '#FF0000', borderRadius: '7px' }}
                        /> */}
                        <CardMedia
                          component="img"
                          src={youtube}
                          alt="youtube"
                          sx={{ width: 20, height: 20, mb: 1 }}
                        />
                      </a>
                    )}
                    {socialLinks?.telegram && (
                      <a
                        href={socialLinks?.telegram}
                        target="_blank"
                        style={{ textDecoration: 'none', color: '#d9cbcb' }}
                        rel="noreferrer"
                      >
                        {/* <TelegramIcon
                          fontSize="large"
                          sx={{ color: '#229ED9', borderRadius: '7px' }}
                        /> */}
                        <CardMedia
                          component="img"
                          src={telegram}
                          alt="telegram"
                          sx={{ width: 20, height: 20, mb: 1 }}
                        />
                      </a>
                    )}
                    {socialLinks?.x && (
                      <a
                        href={socialLinks?.x}
                        target="_blank"
                        style={{ textDecoration: 'none', color: '#d9cbcb' }}
                        rel="noreferrer"
                      >
                        {/* <XIcon
                          fontSize="large"
                          sx={{ color: 'white', backgroundColor: 'black', borderRadius: '7px' }}
                        /> */}
                        <CardMedia
                          component="img"
                          src={twitter}
                          alt="x"
                          sx={{ width: 20, height: 20, mb: 1 }}
                        />
                      </a>
                    )}
                    {socialLinks?.linkedIn && (
                      <a
                        href={socialLinks?.linkedIn}
                        target="_blank"
                        style={{ textDecoration: 'none', color: '#d9cbcb' }}
                        rel="noreferrer"
                      >
                        {/* <LinkedInIcon
                          fontSize="large"
                          sx={{ color: '#0077B5', borderRadius: '7px' }}
                        /> */}
                        <CardMedia
                          component="img"
                          src={linkedin}
                          alt="linkedin"
                          sx={{ width: 20, height: 20, mb: 1 }}
                        />
                      </a>
                    )}
                  </Box>
                </Grid>
              </Grid>
              {/* <WhatsAppIcon link={socialLinks?.whatsapp} isWeb /> */}
            </Container>
          </footer>
          <Stack
            display="flex"
            alignItems="center"
            justifyContent="center"
            padding={2}
            sx={{ backgroundColor: '#1A1A1A' }}
          >
            <Typography className="footer-copyrights">
              <span style={{ color: '#767676' }}>© {new Date().getFullYear()}</span>
              <a
                href="https://www.STEM-xpert.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#A9A9A9', textDecoration: 'none', marginLeft: 4, marginRight: 4 }}
              >
                {' '}
                www.STEM-xpert.com
              </a>{' '}
              <span style={{ color: '#767676' }}>All rights reserved. Powered by</span>{' '}
              <a href="https://osperb.com/" style={{ textDecoration: 'none', color: '#2B70F5' }}>
                {' '}
                osperb
              </a>
            </Typography>
          </Stack>
        </>
      )}
    </>
  );
};

export default Footer;
