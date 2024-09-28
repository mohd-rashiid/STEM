import PropTypes from 'prop-types';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { Box, Grid, Button, Typography } from '@mui/material';

// ----------------------------------------------------------------------

import { useState } from 'react';
import { useSelector } from 'react-redux';

import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import Logo from 'src/components/logo';

import EmailOtpForm from 'src/sections/auth/email-otp-form';
import PartnerRegistrationView from 'src/sections/auth/partnerRegistration/partner-registration-view';

import Footer from '../main/footer';

export default function RegisterLayout({ children, image, name, text, route }) {
  const mdUp = useResponsive('up', 'md');
  // const screen1024Up = useResponsive('up', 1024);
  const { otpData } = useSelector((state) => ({
    otpData: state.auth.otpData,
  }));

  const [email, setEmail] = useState("");
  const renderLogo = (
    <Grid container spacing={2} alignItems="center" justifyContent="space-between">
      <Grid item>
        <Logo
          color="light"
          sx={{
            zIndex: 9,
            m: { xs: 2, md: 5 },
          }}
        />
      </Grid>
      <Grid item sx={{ m: { xs: 2, md: 5 } }}>
        <Link href={route} component={RouterLink}>
          <Button
            sx={{
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '100px',
              padding: '7px 25px',
              color: 'white',
            }}
          >
            Log in
          </Button>
        </Link>
      </Grid>
    </Grid>
  );

  const renderContent = (
    <Typography>Shibili</Typography>
    // <Stack
    //   sx={{
    //     display: 'flex',
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     backgroundSize: 'cover',
    //     backgroundColor: 'rgba(255, 255, 255, 0.25)',
    //     '&::before': {
    //       width: 1,
    //       // height: 1,
    //       zIndex: -1,
    //       content: "''",
    //       opacity: 0.24,
    //       position: 'absolute',
    //       backgroundSize: 'cover',
    //       backgroundRepeat: 'no-repeat',
    //       backgroundPosition: 'center center',
    //       backgroundImage: 'url(/assets/background/overlay_4.jpg)',
    //     },
    //   }}
    // >
    //   {children}
    // </Stack>
  );

  // const handleWindowSize = () => {
  //   if (screen1024Up) {
  //     return '15rem';
  //   }
  //   return '5rem';
  // };

  const renderSection = (
    <>
      <Stack
        spacing={2}
        alignItems="center"
        justifyContent="end"
        flexDirection="row"
        sx={{
          mt: 5,
          pr: 8,
        }}
      >
        <Box sx={{ height: 140, width: 5, backgroundColor: '#FAA74A', borderRadius: '50px' }} />
        <Stack>
          <Typography
            variant="h4"
            sx={{
              // fontSize: mdUp ? '34px' : '28px',
              // letterSpacing: '-0.4px',
              color: 'white',
              // textAlign: 'center',
            }}
          >
            Register as a {name}
          </Typography>
          {mdUp && (
            <Typography
              variant="caption"
              sx={{
                fontSize: '15px',
                // lineHeight: '32px',
                // mx: handleWindowSize(),
                // my: '1rem',
                pt: 1,
                textAlign: 'justify',
                width: '400px',
              }}
              color="white"
            >
              {text}
            </Typography>
          )}
        </Stack>
      </Stack>
      <Stack direction="row" justifyContent="end" mr={4} mt={4}>
        {otpData?.token ? <PartnerRegistrationView email={email} /> : <EmailOtpForm email={email} setEmail={setEmail} />}
      </Stack>
      {/* {children} */}
    </>
  );

  return (
    <Stack
      component="main"
      direction="column"
      sx={{
        position: 'relative',
      }}
    >
      <Stack
        sx={{
          minHeight: '100vh',
          width: '100%',
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
        }}
      >
        {renderLogo}
        {renderSection}
        {/* {mdUp && renderSection} */}
      </Stack>

      {/* {renderContent} */}
      <Footer />
    </Stack>
  );
}

RegisterLayout.propTypes = {
  children: PropTypes.node,
  image: PropTypes.string,
  name: PropTypes.string,
  text: PropTypes.string,
  route: PropTypes.any,
};
