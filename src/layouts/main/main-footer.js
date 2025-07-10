import React, { useEffect } from 'react';
// import { Link } from 'react-router-dom';

import Container from '@mui/material/Container';
// import TwitterIcon from '@mui/icons-material/Twitter';
// import FacebookIcon from '@mui/icons-material/Facebook';
// import LinkedInIcon from '@mui/icons-material/LinkedIn';
// import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import youtube from 'src/assets/icons/socialIcons/youtube.png';
import twitter from 'src/assets/icons/socialIcons/twitter.png';
import whatsapp from 'src/assets/icons/socialIcons/whatsapp.png';
import faceBook from 'src/assets/icons/socialIcons/facebook.png';
import telegram from 'src/assets/icons/socialIcons/telegram.png';
import linkedin from 'src/assets/icons/socialIcons/linkedin.png';
import instagram from 'src/assets/icons/socialIcons/instagram.png';

import {
  Box,
  Grid,
  List,
  Stack,
  ListItem,
  Typography,
  ListItemText,
  CardMedia,
} from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';
import { useDispatch, useSelector } from 'react-redux';
import { getSettingsDetails } from 'src/server/api/settings';

import { colors } from 'src/theme/colors';

// import Logo from 'src/components/logo';
import LogoAcademy from 'src/components/logo/logoAcademy';
import WhatsappIcon from 'src/sections/landingPage/segment/WhatsappIcon';
// import { useDevice } from '../../hooks/useResponsive';
// import MobileFooter from './MobileFooter';

const MainFooter = () => {
  // const location = useLocation();
  // const { isMobile } = useDevice();

  // console.log('data :', scrollValue);
  const mdUp = useResponsive('up', 'md');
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
      itemName: 'Stem & Tinkering LAB',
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

  const dispatch = useDispatch();
  const { settingsDetails } = useSelector((state) => ({
    settingsDetails: state.settings.settingsDetails?.settings,
  }));
  const socialLinks = settingsDetails?.social_links;

  useEffect(() => {
    dispatch(getSettingsDetails({ dispatch }));
  }, [dispatch]);

  return (
    <>
      {/* {isMobile ? (
        <> <MobileFooter company={footerCompanyItems} quick={footerQuickItems} /> </>
      ) : ( */}
      <>
        <footer
          style={{
            backgroundColor: colors.stem_blue,
            padding: '20px 0',
            color: '#FFF',
            borderBottom: '1px solid #FFFFFF1A',
          }}
        >
          <Container maxWidth="xxl">
            <Grid container spacing={3}>
              {/* Company Info */}
              <Grid item xs={12} md={6}>
                <Grid item className="">
                  <Box
                    width={mdUp ? '200px' : '100%'}
                    alignContent={mdUp ? 'flex-start' : 'center'}
                    display={mdUp ? 'block' : 'flex'}
                    flexDirection={mdUp ? '' : 'column'}
                    alignItems={mdUp ? '' : 'center'}
                  >
                    {/* <img
                      className="footerlogo"
                      src={`/assets/logo-black.png`}
                      alt="Logo"
                      style={{
                        height: '80px',
                        width: '300px',
                        objectFit: 'contain',
                        marginLeft: -13,
                      }}
                    /> */}
                    {/* <Logo
                      theme="dark"
                      sx={{
                        zIndex: 9,
                        // No need for absolute positioning here
                        m: { xs: 2, md: 5 },
                      }}
                    /> */}
                    <LogoAcademy
                      theme="dark"
                      sx={{
                        zIndex: 9,
                        // No need for absolute positioning here
                        m: { xs: 2, md: 5 },
                      }}
                    />

                    <ul>
                      {/* <Typography sx={{ color: 'rgba(255, 255, 255, 0.40)' }}>
                        Be sure to take a look at our Terms of Use and Privacy Policy
                      </Typography>
                      <br /> */}
                      <a
                        style={{ color: '#d9cbcb', textDecoration: 'none' }}
                        href="tel:9400 451 133"
                      >
                        <Typography
                          sx={{ color: colors.white }}
                          textAlign={mdUp ? 'flex-start' : 'center'}
                        >
                          +91 9400 451 133
                        </Typography>
                      </a>
                      <a
                        target="_blank"
                        href="mailto:contact@stem-xpert.com"
                        style={{ color: '#d9cbcb', textDecoration: 'none' }}
                        rel="noreferrer"
                      >
                        <Typography
                          sx={{ color: colors.white, fontSize: '14px', whiteSpace: 'nowrap' }}
                          textAlign={mdUp ? 'flex-start' : 'center'}
                        >
                          contact@stem-xpert.com
                        </Typography>
                      </a>
                    </ul>
                  </Box>
                </Grid>
              </Grid>

              {/* Quick Links */}
              {/* <Stack
                sx={{
                  flexDirection: mdUp ? '' : 'row',
                  justifyContent: mdUp ? '' : 'center',
                }}
              > */}
              <Grid item xs={6} md={2} sx={{ marginTop: mdUp ? '2rem' : '0.5rem' }}>
                <ul style={{ listStyleType: 'none', padding: 0, lineHeight: '30px' }}>
                  <List dense sx={{ fontSize: 18, fontWeight: 600 }}>
                    <Typography
                      justifyContent={mdUp ? 'flex-start' : 'center'}
                      fontWeight={600}
                      sx={{
                        color: '#FFF',
                        display: 'flex',
                        // alignItems: 'center',
                        // justifyContent: 'flex-start',
                        paddingBottom: '25px',
                        marginLeft: mdUp ? 2 : 0,
                      }}
                    >
                      Company
                    </Typography>
                    {footerCompanyItems?.map((item, key) => (
                      <a
                        key={key}
                        href={item?.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: 'none' }}
                      >
                        {' '}
                        <ListItem
                          TextAlign={mdUp ? 'flex-start' : 'center'}
                          sx={{
                            display: 'flex',
                            // alignItems: 'flex-start',
                            textAlign: mdUp ? 'flex-start' : 'center',
                            pb: 1,
                          }}
                        >
                          <ListItemText
                            justifyContent={mdUp ? 'flex-start' : 'center'}
                            sx={{ color: '#FFFFFFB2' }}
                            primary={item?.itemName}
                            className="footer-item"
                          />
                        </ListItem>
                      </a>
                    ))}
                  </List>
                </ul>
              </Grid>
              <Grid item xs={6} md={2} sx={{ marginTop: mdUp ? '2rem' : '0.5rem' }}>
                <ul style={{ listStyleType: 'none', padding: 0, lineHeight: '30px' }}>
                  <List dense sx={{ fontSize: 18, fontWeight: 600 }}>
                    <Typography
                      justifyContent={mdUp ? 'flex-start' : 'center'}
                      fontWeight={600}
                      sx={{
                        color: '#FFF',
                        display: 'flex',
                        alignItems: 'center',

                        paddingBottom: '25px',
                        marginLeft: mdUp ? 2 : 0,
                      }}
                    >
                      Quick Links
                    </Typography>
                    {footerQuickItems?.map((item, key) => (
                      <a
                        key={key}
                        href={item?.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: 'none' }}
                      >
                        {' '}
                        <ListItem
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: mdUp ? 'flex-start' : 'center',
                            fontWeight: '300',
                            pb: 1,
                          }}
                        >
                          <ListItemText
                            className="footer-item"
                            sx={{ color: '#FFFFFFB2' }}
                            primary={item?.itemName}
                          />
                        </ListItem>
                      </a>
                    ))}
                  </List>
                </ul>
              </Grid>
              {/* </Stack> */}
              {/* Social Links */}
              <Grid item sx={{ marginTop: mdUp ? '3rem' : '0.5rem' }} xs={12} md={2}>
                <Typography
                  justifyContent={mdUp ? 'flex-start' : 'center'}
                  sx={{
                    marginTop: 1,
                    color: '#FFF',
                    display: 'flex',
                    alignItems: 'center',
                    paddingBottom: '30px',
                  }}
                >
                  Follow Us!
                </Typography>
                <Box
                  justifyContent={mdUp ? 'flex-start' : 'center'}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    color: colors.white,
                    gap: 1,
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    flexWrap="wrap"
                    justifyContent="start"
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
                          sx={{ width: 20, height: 20, mb: 1 }}
                          src={instagram}
                          alt="instagram"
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
                          sx={{ width: 20, height: 20, mb: 1 }}
                          src={faceBook}
                          alt="facebook"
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
                          sx={{ width: 20, height: 20, mb: 1 }}
                          src={youtube}
                          alt="youtube"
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
                          sx={{ width: 20, height: 20, mb: 1 }}
                          src={telegram}
                          alt="telegram"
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
                          sx={{ width: 20, height: 20, mb: 1 }}
                          src={twitter}
                          alt="x"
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
                          sx={{ width: 20, height: 20, mb: 1 }}
                          src={linkedin}
                          alt="linkedin"
                        />
                      </a>
                    )}
                  </Stack>
                </Box>
              </Grid>
            </Grid>
            <WhatsappIcon link="919400451133" />
          </Container>
        </footer>

        <Stack
          display="flex"
          alignItems="center"
          justifyContent="center"
          padding={2}
          sx={{ backgroundColor: colors.stem_blue }}
        >
          <Typography className="footer-copyrights">
            <span style={{ color: '#FFFFFFB2' }}>© {new Date().getFullYear()}</span>
            <a
              href="https://www.STEM-xpert.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FFFFFF', textDecoration: 'none', marginLeft: 4, marginRight: 4 }}
            >
              {' '}
              www.STEM-xpert.com
            </a>{' '}
            <span style={{ color: '#FFFFFFB2' }}>All rights reserved. Powered by</span>{' '}
            <span style={{ color: '#FFFFFF' }}>STEM-Xpert</span>{' '}
            {/* <a href="https://osperb.com/" style={{ textDecoration: 'none', color: '#2B70F5' }}>
              {' '}
              osperb
            </a> */}
          </Typography>
        </Stack>
      </>
      {/* )} */}
    </>
  );
};

export default MainFooter;
