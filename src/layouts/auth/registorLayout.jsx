import PropTypes from 'prop-types';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { Box, Grid, Button, Typography } from '@mui/material'; // Import CardMedia
import { useSelector } from 'react-redux';

import { RouterLink } from 'src/routes/components';

// import academyLogo from 'src/assets/logo/Academy_logo.png.png';

import Logo from 'src/components/logo';
import { useLocation } from 'react-router-dom';
import EmailOtpForm from 'src/sections/auth/email-otp-form';
import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';
import LogoAcademy from 'src/components/logo/logoAcademy';

import Footer from '../main/footer';

export default function RegisterLayout({ children, image, name, text, route }) {
  const { isMobile } = useDevice();
  const { otpData } = useSelector((state) => ({
    otpData: state.auth.otpData?.response,
  }));
  const location = useLocation();
  const isAcademyPath = location.pathname === '/academy-registration';

  const renderLogo = (
    <Grid container spacing={2} alignItems="center" justifyContent="space-between">
      <Grid item>
        {isAcademyPath ? (
          <LogoAcademy sx={{ ml: 3 }} />
        ) : (
          <Logo
            color="light"
            sx={{
              zIndex: 9,
              m: { xs: 2, md: 5 },
            }}
          />
        )}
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

  const renderSection = (
    <>
      <Stack
        spacing={2}
        alignItems="center"
        justifyContent={isMobile ? 'center' : 'flex-end'}
        flexDirection="row"
        sx={{
          mt: 5,
          pr: isMobile ? 0 : 8,
        }}
      >
        {!isMobile && (
          <Box sx={{ height: 140, width: 5, backgroundColor: '#FAA74A', borderRadius: '50px' }} />
        )}
        <Stack>
          <Typography
            variant="h4"
            sx={{
              color: 'white',
            }}
          >
            {name === 'Academy' ? (
              <>
                {/* {name === 'Academy' ? (
              // <CardMedia
              //   component="img"
              //   image={academyLogo}
              //   alt="Academy Logo"
              //   sx={{
              //     width: '382px',
              //     height: 'auto',
              //     mb: 1,
              //   }}
              // /> */}
                Create your{' '}
                <Box component="span" sx={{ color: 'orange' }}>
                  STEM Academy
                </Box>{' '}
                account
              </>
            ) : (
              `Register as a ${name}`
            )}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontSize: '15px',
              pt: 1,
              px: isMobile ? 1 : 0,
              textAlign: 'justify',
              width: isMobile ? '300px' : '400px',
            }}
            color="white"
          >
            {text}
          </Typography>

          {/* Conditionally render Academy logo */}
        </Stack>
      </Stack>
      <Stack
        direction="row"
        justifyContent={isMobile ? 'center' : 'flex-end'}
        mr={isMobile ? 0 : 4}
        mt={4}
      >
        {otpData?.token ? children : <EmailOtpForm name={name} />}
      </Stack>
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
      </Stack>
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
