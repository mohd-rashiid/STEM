import { Link } from 'react-router-dom';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import XIcon from '@mui/icons-material/X';
import Container from '@mui/material/Container';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Box, Grid, List, Stack, ListItem, Typography, ListItemText } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { getSettingsDetails } from 'src/server/api/settings';

import Logo from 'src/components/logo';
// import { useDevice } from '../../hooks/useResponsive';
// import MobileFooter from './MobileFooter';

const Footer = () => {
  // const location = useLocation();
  // const { isMobile } = useDevice();
  const dispatch = useDispatch();
  const { settingsDetails } = useSelector((state) => ({
    settingsDetails: state.settings.settingsDetails?.settings,
  }));

  const socialLinks = settingsDetails?.social_links;

  useEffect(() => {
    dispatch(getSettingsDetails({ dispatch }));
  }, [dispatch]);

  // console.log('data :', scrollValue);
  const mdUp = useResponsive('up', 'md');
  const footerCompanyItems = [
    {
      itemName: 'Terms and Condition',
      link: '/',
    },
    {
      itemName: 'Privacy Policy',
      link: '/',
    },
  ];

  const footerQuickItems = [
    {
      itemName: 'About Us',
      link: '/',
    },
    {
      itemName: 'Contact Us',
      link: '/',
    },

    {
      itemName: 'Help Desk',
      link: '/',
    },
    {
      itemName: 'FAQ',
      link: '/',
    },
  ];

  return (
    <>
      {/* {isMobile ? (
        <> <MobileFooter company={footerCompanyItems} quick={footerQuickItems} /> </>
      ) : ( */}
      <>
        <footer
          style={{
            backgroundColor: '#1A1A1A',
            padding: '20px 0',
            color: '#FFF',
            border: '1px solid #212121',
          }}
        >
          <Container>
            <Grid container spacing={3}>
              {/* Company Info */}
              <Grid item xs={12} md={6}>
                <Grid item className="">
                  <Box
                    width={mdUp ? '200px' : '100%'}
                    alignContent={mdUp ? 'flex-start' : 'center'}
                    display={mdUp ? 'block' : 'flex'}
                    flexDirection={mdUp ? '' : 'column'}
                    alignItems={mdUp ? 'start' : 'center'}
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
                    <Logo
                      sx={{
                        zIndex: 9,
                        // No need for absolute positioning here
                        m: { xs: 2, md: 5, },
                      }}
                    />
                  </Box>
                      <Typography sx={{ color: 'rgba(255, 255, 255, 0.40)' }}>
                        Be sure to take a look at our Terms of Use and Privacy Policy
                      </Typography>
                      <br />
                      <Typography
                        sx={{ color: '#A9A9A9' }}
                        // textAlign={mdUp ? 'flex-start' : 'center'}
                        textAlign='flex-start'
                      >
                        +91 9400 451 133
                      </Typography>
                      <Typography
                        sx={{ color: '#A9A9A9', fontSize: '12px' }}
                          // textAlign={mdUp ? 'flex-start' : 'center'}
                          textAlign='flex-start'
                      >
                        contact@stem-xpert.com
                      </Typography>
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
                      // justifyContent={mdUp ? 'flex-start' : 'center'}
                      justifyContent='flex-start'
                      sx={{
                        color: '#FFF',
                        display: 'flex',
                        // alignItems: 'center',
                        // justifyContent: 'flex-start',
                        paddingBottom: mdUp ? '25px' : '10px',
                        marginLeft: 2,
                      }}
                    >
                      Legal
                    </Typography>
                    {footerCompanyItems?.map((item, key) => (
                      <Link style={{ textDecoration: 'none' }} key={key} to={item?.link}>
                        <ListItem
                          // TextAlign={mdUp ? 'flex-start' : 'center'}
                          TextAlign='flex-start'
                          sx={{
                            display: 'flex',
                            // alignItems: 'flex-start',
                            // textAlign: mdUp ? 'flex-start' : 'center',
                            textAlign:'flex-start'
                          }}
                        >
                          <ListItemText
                            justifyContent={mdUp ? 'flex-start' : 'center'}
                            sx={{ color: '#A9A9A9' }}
                            primary={item?.itemName}
                          />
                        </ListItem>
                      </Link>
                    ))}
                  </List>
                </ul>
              </Grid>
              <Grid item xs={6} md={2} sx={{ marginTop: mdUp ? '2rem' : '0.5rem' }}>
                <ul style={{ listStyleType: 'none', padding: 0, lineHeight: '30px' }}>
                  <List dense sx={{ fontSize: 18, fontWeight: 600 }}>
                    <Typography
                       // justifyContent={mdUp ? 'flex-start' : 'center'}
                       justifyContent='flex-start'
                      sx={{
                        color: '#FFF',
                        display: 'flex',
                        alignItems: 'center',

                        paddingBottom: mdUp ? '25px' : '10px',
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
                            // textAlign: mdUp ? 'flex-start' : 'center',
                            textAlign:'flex-start'
                          }}
                        >
                          <ListItemText sx={{ color: '#A9A9A9' }} primary={item?.itemName} />
                        </ListItem>
                      </Link>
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

                    paddingBottom: mdUp ? '30px' : '15px',
                  }}
                >
                  Follow Us!
                </Typography>
                <Box
                  justifyContent={mdUp ? 'flex-start' : 'center'}
                  sx={{ display: 'flex', alignItems: 'center', color: '#A9A9A9' }}
                >
                  {socialLinks?.whatsapp && (
                    <a href={`https://wa.me/${socialLinks?.whatsapp}`}>
                      <WhatsAppIcon sx={{ marginRight: 1 }} color="action" />
                    </a>
                  )}
                  {socialLinks?.instagram && (
                    <a href={socialLinks?.instagram}>
                      <InstagramIcon sx={{ marginRight: 1 }} color="action" />
                    </a>
                  )}
                  {socialLinks?.facebook && (
                    <a href={socialLinks?.facebook}>
                      <FacebookIcon sx={{ marginRight: 1 }} color="action" />
                    </a>
                  )}
                  {socialLinks?.x && (
                    <a href={socialLinks?.x}>
                      <XIcon sx={{ marginRight: 1 }} color="action" />
                    </a>
                  )}
                  {socialLinks?.linkedIn && (
                    <a href={socialLinks?.linkedIn}>
                      <LinkedInIcon sx={{ marginRight: 1 }} color="action" />
                    </a>
                  )}
                  {/* <YouTubeIcon /> */}
                </Box>
              </Grid>
            </Grid>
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
            <span style={{ color: '#767676' }}>© 2024</span>
            <span style={{ color: '#A9A9A9' }}> www.STEMxpert.com</span>{' '}
            <span style={{ color: '#767676' }}>All rights reserved. Powered by</span>{' '}
            <a href="https://osperb.com/" style={{ textDecoration: 'none', color: '#2B70F5' }}>
              {' '}
              osperb
            </a>
          </Typography>
        </Stack>
      </>
      {/* )} */}
    </>
  );
};

export default Footer;
