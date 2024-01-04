import { m } from 'framer-motion';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import { Fab } from '@mui/material';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { bgGradient } from 'src/theme/css';

import { varFade, varBounce, MotionContainer } from 'src/components/animate';

// ----------------------------------------------------------------------

const REGISTER_DATA = [
  {
    title: 'Register as Partner',
    description: 'India‘s biggest STEM provider solutions Powered by STEM-Xpert',
    buttons: [
      {
        link: paths.auth.partner_registration,
        text: 'Register as Partner',
        theme: 'warning',
      },
      {
        link: paths.auth.login_partner,
        text: 'Partner Login',
        theme: 'success',
      },
    ],
  },
  {
    title: 'Register as a School',
    description: 'Register your educational institution with our STEM system.',
    buttons: [
      {
        link: paths.auth.school_registration,
        text: 'Register as School',
        theme: 'warning',
      },
      {
        link: paths.auth.login_school,
        text: 'School Login',
        theme: 'success',
      },
    ],
  },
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

  return (
    <Box
      sx={{
        ...bgGradient({
          color: alpha(theme.palette.grey[900], 0.8),
          imgUrl: '/assets/images/contact/hero.jpg',
        }),
        height: { md: 560 },
        py: { xs: 10, md: 0 },
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Container component={MotionContainer}>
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
      </Container>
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
