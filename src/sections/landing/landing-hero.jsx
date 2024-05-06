import { m } from 'framer-motion';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { Fab, Grid, Button, Container } from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';

// import { useResponsive } from 'src/hooks/use-responsive';

import { bgGradient } from 'src/theme/css';
import landingBg from 'src/assets/other/Landing.jpeg';

import Logo from 'src/components/logo';
import { varFade, varBounce, MotionContainer } from 'src/components/animate';

// ----------------------------------------------------------------------

const REGISTER_DATA = [
  {
    title: 'Register as Partner',
    description: 'India‘s biggest STEM provider solutions Powered by STEM-Xpert',
    buttons: [
      {
        link: paths.auth.partner_registration,
        text: 'Register ',
        theme: 'warning',
      },
      {
        link: paths.public.partner_login,
        text: 'Login',
        theme: '#rgba(0, 0, 0, 0) !important',
      },
    ],
  },
  {
    title: 'Register as a School',
    description: 'Register your educational institution with our STEM system.',
    buttons: [
      {
        link: paths.auth.school_registration,
        text: 'Register',
        theme: 'warning',
      },
      {
        link: paths.public.school_login,
        text: 'Login',
        theme: 'transparent',
      },
    ],
  },
  // {
  //   title: 'Register to our academy',
  //   description: 'Complete Solution For STEM education, Coding, Robotics',
  //   buttons: [
  //     {
  //       link: paths.auth.academy_registration,
  //       text: 'Register',
  //       theme: 'warning',
  //     },
  //     // {
  //     //   link: paths.auth.login_academy,
  //     //   text: 'Login',
  //     //   theme: 'transparent',
  //     // },
  //     {
  //       link: paths.public.academy_landing,
  //       text: 'Academy Home',
  //       theme: 'transparent',
  //     },
  //   ],
  // },
  // {
  //   title: 'Prague',
  //   description: '508 Bridle Avenue Newnan, GA 30263',
  //   phoneNumber: '(252) 555-0126',
  // },
  // {
  //   title: 'Moscow',
  //   description: '508 Bridle',
  //   phoneNumber: '(307) 555-0133',
  // },
];

// ----------------------------------------------------------------------

export default function LandingHero() {
  const theme = useTheme();
  const route = useRouter();
  // const mdUp = useResponsive('up', 'md');
  return (
    <Box
      sx={{
        ...bgGradient({
          color: alpha(theme.palette.grey[900], 0),
          // imgUrl: '/assets/images/contact/hero.jpg',
          imgUrl: landingBg,
        }),
        height: { md: '100vh' },
        py: { xs: 2, md: 0 },
        overflow: 'hidden',
        backgroundSize: 'cover',
        // position: 'relative',
      }}
    >
      <Grid container spacing={2} alignItems="center" justifyContent="space-between">
        <Grid item>
          <Logo
            color="light"
            sx={{
              zIndex: 9,
              // No need for absolute positioning here
              m: { xs: 2, md: 5 },
            }}
          />
        </Grid>
        <Grid item sx={{ m: { xs: 2, md: 5 } }}>
          <Link href={paths.public.admin_login} component={RouterLink}>
            <Button
              sx={{
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '100px',
                padding: '7px 25px',
                color: 'white',
                textDecoration: 'none',
              }}
            >
              Log in
            </Button>
          </Link>
        </Grid>
      </Grid>
      {/* <Container component={MotionContainer} sx={{ display: 'flex', flexDirection: 'row' }}>
        <Box
          sx={{
            bottom: { md: 80 },
            position: { md: 'absolute' },
            textAlign: { xs: 'center', md: 'unset' },
          }}
        >
          <TextAnimate
            text="STEM-XPERT"
            sx={{ color: 'primary.main' }}
            variants={varFade().inRight}
          />
          <br />

          <Stack spacing={2} display="inline-flex" direction="row" sx={{ color: 'common.white' }}>
            <TextAnimate text="to" />
            <TextAnimate text="join" />
            <TextAnimate text="our" />
            <TextAnimate text="team" />
          </Stack>
        </Box>
        <Box>
          <Stack
            spacing={5}
            alignItems={{ xs: 'center', md: 'unset' }}
            direction={{ xs: 'column', md: 'row' }}
            sx={{ mt: 5, color: 'common.white' }}
          >
            {REGISTER_DATA.map((contact) => (
              <Stack key={contact.title} sx={{ maxWidth: 250 }}>
                <m.div variants={varFade().in}>
                  <Typography variant="h6" gutterBottom>
                    {contact.title}
                  </Typography>
                </m.div>

                <m.div variants={varFade().inRight}>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {contact.description}
                  </Typography>
                </m.div>
                {contact?.buttons?.map((item, key) => (
                  <m.div
                    key={key}
                    variants={varBounce().inLeft}
                    transition={{
                      mass: 400,
                      stiffness: 400,
                    }}
                  >
                    <Fab
                      sx={{ mt: 3, mr: 3 }}
                      onClick={() => route.push(item.link)}
                      color={item.theme}
                      variant="extended"
                    >
                      {item?.text}
                    </Fab>
                  </m.div>
                ))}
              </Stack>
            ))}
          </Stack>
        </Box>
      </Container> */}
      <Grid>
        <Stack>
          <Container
            component={MotionContainer}
            sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}
          >
            <Box
              sx={{
                marginTop: '2.5rem',
                // bottom: { md: 80 },
                // position: { md: 'absolute' },
                textAlign: { xs: 'center', md: 'center' },
              }}
            >
              <TextAnimate
                text="STEM-XPERT"
                sx={{ color: 'common.white', fontWeight: '500', fontSize: '58px' }}
                variants={varFade().inRight}
              />
              <br />

              <Stack
                spacing={2}
                display="inline-flex"
                direction="row"
                sx={{ color: 'common.white' }}
              >
                <TextAnimate sx={{ fontWeight: '500' }} text="to" />
                <TextAnimate sx={{ fontWeight: '500' }} text="join" />
                <TextAnimate sx={{ fontWeight: '500' }} text="our" />
                <TextAnimate sx={{ fontWeight: '500' }} text="team" />
              </Stack>
            </Box>
          </Container>
        </Stack>
      </Grid>
      <Container
        component={MotionContainer}
        sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around' }}
      >
        <Grid>
          <Box>
            <Stack
              spacing={{ xs: 10, md: 35 }}
              alignItems={{ xs: 'center', md: 'center' }}
              justifyContent="space-evenly"
              direction={{ xs: 'column', md: 'row' }}
              sx={{ mt: '4rem', color: 'common.white' }}
            >
              {REGISTER_DATA.map((contact) => (
                <Stack key={contact.title} sx={{ maxWidth: 250 }}>
                  <m.div variants={varFade().in}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: '500' }}>
                      {contact.title}
                    </Typography>
                  </m.div>

                  <m.div variants={varFade().inRight}>
                    <Typography
                      variant="body2"
                      sx={{ opacity: 0.7, lineHeight: '26px', fontWeight: '400' }}
                    >
                      {contact.description}
                    </Typography>
                  </m.div>
                  <Stack sx={{ flexDirection: 'row' }}>
                    {contact?.buttons?.map((item, key) => (
                      <m.div
                        key={key}
                        variants={varBounce().inLeft}
                        transition={{
                          mass: 400,
                          stiffness: 400,
                        }}
                      >
                        <Fab
                          sx={{
                            mt: 3,
                            mr: 3,
                            py: 1,
                            px: 3,
                            boxShadow: 'none',
                            // second btn
                            ...(key === 1 && {
                              border: '1px solid rgba(255, 255, 255, 0.3)',
                              backgroundColor: 'transparent',
                              color: 'white',
                              '&:hover': {
                                backgroundColor: 'rgba(145, 158, 171, 0.08)',
                              },
                            }),
                            ...(key === 0 && {
                              backgroundColor: '#F49935',
                              color: 'white',
                            }),
                          }}
                          onClick={() => route.push(item.link)}
                          color={item.theme}
                          variant="extended"
                        >
                          {item?.text}
                        </Fab>
                      </m.div>
                    ))}
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Grid>
      </Container>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mt: 7,
        }}
      >
        <Button
          onClick={() => route?.push(paths.public.academy_landing)}
          variant="outlined"
          color="info"
        >
          Academy Home
        </Button>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------

function TextAnimate({ text, variants, sx, ...other }) {
  return (
    <Box
      component={m.div}
      sx={{
        typography: 'h1',
        overflow: 'hidden',
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      {text.split('').map((letter, index) => (
        <m.span key={index} variants={variants || varFade().inUp}>
          {letter}
        </m.span>
      ))}
    </Box>
  );
}

TextAnimate.propTypes = {
  sx: PropTypes.object,
  text: PropTypes.string,
  variants: PropTypes.object,
};
