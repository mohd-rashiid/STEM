import { Link } from 'react-router-dom';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// import XIcon from '@mui/icons-material/X';
import Container from '@mui/material/Container';
// import YouTubeIcon from '@mui/icons-material/YouTube';
// import FacebookIcon from '@mui/icons-material/Facebook';
// import TelegramIcon from '@mui/icons-material/Telegram';
// import LinkedInIcon from '@mui/icons-material/LinkedIn';
// import WhatsAppIcon from '@mui/icons-material/WhatsApp';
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
  ListSubheader,
  ListItemButton,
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
import WhatsappIcon from 'src/sections/landingPage/segment/WhatsappIcon';

import MobileFooter from './MobileFooter';

const Footer = () => {
  // const location = useLocation();
  const dispatch = useDispatch();
  const isMobiles = useDevice();
  const isMobile = isMobiles?.isMobile;

  const { settingsDetails } = useSelector((state) => ({
    settingsDetails: state.settings.settingsDetails?.settings,
  }));
  const socialLinks = settingsDetails?.social_links;

  useEffect(() => {
    dispatch(getSettingsDetails({ dispatch }));
  }, [dispatch]);

  // console.log(isMobiles);

  console.log('social links :', socialLinks);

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
        <MobileFooter company={footerCompanyItems} quick={footerQuickItems} />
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
                      <ul style={{ paddingLeft: '0px', listStyleType: 'none' }}>
                        <li style={{ marginBottom: '8px' }}>
                          <Typography component="span" sx={{ color: '#d9cbcb' }}>
                            {' '}
                            <a
                              href="tel:+919400451133"
                              style={{
                                color: '#d9cbcb',
                                textDecoration: 'none',
                              }}
                            >
                              +91 9400 451 133
                            </a>
                          </Typography>
                        </li>
                        <li>
                          <Typography component="span" sx={{ color: '#d9cbcb' }}>
                            <a
                              href="mailto:contact@stem-xpert.com"
                              style={{
                                color: '#d9cbcb',
                                textDecoration: 'none',
                              }}
                              target="_blank"
                              rel="noreferrer"
                            >
                              contact@stem-xpert.com
                            </a>
                          </Typography>
                        </li>
                      </ul>
                    </Box>
                  </Grid>
                </Grid>
                {/* Company Section */}
                <Grid item xs={12} md={2} className="footer-list-items" p={2}>
                  <List
                    dense
                    sx={{ padding: 0, margin: 0 }}
                    component="nav"
                    aria-labelledby="company-list-header"
                    role="list" // Ensure proper list role
                  >
                    {/* Ensure ListSubheader is inside a ListItem */}
                    <ListItem disablePadding role="none">
                      <ListSubheader
                        id="company-list-header"
                        component="div"
                        sx={{
                          color: '#FFF',
                          fontSize: '16px',
                          backgroundColor: 'transparent',
                          paddingLeft: 0,
                          paddingBottom: '10px',
                        }}
                      >
                        Company
                      </ListSubheader>
                    </ListItem>

                    {/* Ensure each ListItem has the correct role */}
                    {footerCompanyItems?.map((item, key) => (
                      <ListItem key={key} disablePadding role="listitem">
                        <ListItemButton
                          component={Link}
                          to={item?.link}
                          sx={{
                            paddingY: '6px',
                            paddingX: '0px',
                            '&:hover': { backgroundColor: 'transparent' },
                          }}
                        >
                          <ListItemText
                            primary={item?.itemName}
                            sx={{
                              color: '#d9cbcb',
                              fontSize: '14px',
                              fontWeight: 400,
                              '&:hover': { color: '#d9cbcb' },
                            }}
                          />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                </Grid>

                {/* Quick Links Section */}
                <Grid item xs={12} md={2} className="footer-list-items">
                  <List
                    dense
                    sx={{ padding: 0, margin: 0 }}
                    component="nav"
                    aria-labelledby="quick-links-header"
                    role="list" // Ensure the list is correctly recognized
                  >
                    {/* List header should be inside a ListItem with role="none" */}
                    <ListItem disablePadding role="none">
                      <ListSubheader
                        id="quick-links-header"
                        component="div"
                        sx={{
                          color: '#FFF',
                          fontSize: '16px',
                          backgroundColor: 'transparent',
                          paddingLeft: 0,
                          paddingBottom: '10px',
                        }}
                      >
                        Quick Links
                      </ListSubheader>
                    </ListItem>

                    {/* Ensure each ListItem has role="listitem" */}
                    {footerQuickItems?.map((item, key) => (
                      <ListItem key={key} disablePadding role="listitem">
                        <ListItemButton
                          component={Link}
                          to={item?.link}
                          sx={{
                            paddingY: '6px',
                            paddingX: '0px',
                            '&:hover': { backgroundColor: 'transparent' },
                          }}
                        >
                          <ListItemText
                            primary={item?.itemName}
                            sx={{
                              color: '#d9cbcb',
                              fontSize: '14px',
                              '&:hover': { color: '#d9cbcb' },
                            }}
                          />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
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
              <WhatsappIcon link={socialLinks?.whatsapp} isWeb />
            </Container>
          </footer>
          <Stack display="flex" alignItems="center" justifyContent="center" padding={2}>
            <Typography className="footer-copyrights">
              <span style={{ color: '#d9cbcb' }}>© {new Date().getFullYear()}</span>
              <a
                href="https://www.STEM-xpert.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#d9cbcb', textDecoration: 'none', marginLeft: 4, marginRight: 4 }}
              >
                {' '}
                www.STEM-xpert.com
              </a>{' '}
              <span style={{ color: '#d9cbcb' }}>All rights reserved. Powered by</span>{' '}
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
