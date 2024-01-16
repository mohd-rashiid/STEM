import PropTypes from 'prop-types';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { Grid, Button, Typography } from '@mui/material';

// ----------------------------------------------------------------------

import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import Footer from 'src/layouts/main/Footer';

import Logo from 'src/components/logo';
import bgImage from 'src/assets/Dashboard/img.png';
export default function RegisterLayout({ children, image, name, text, route }) {
  const mdUp = useResponsive('up', 'md');
  const screen1024Up = useResponsive('up', 1024);
  const renderLogo = (
    // <Stack>
    //   <Grid>
    //     <Logo
    //       sx={{
    //         zIndex: 9,
    //         position: 'absolute',
    //         m: { xs: 2, md: 5 },
    //       }}
    //     />
    //   </Grid>
    //   <Grid>
    //     <Button>Log in</Button>
    //   </Grid>
    // </Stack>
    <Grid container spacing={2} alignItems="center" justifyContent="space-between">
      <Grid item>
        <Logo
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
    <Stack
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // backgroundImage: `url(${bgImage})`,
        position: 'relative',
        backgroundSize: 'cover',
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        '&::before': {
          width: 1,
          height: 1,
          zIndex: -1,
          content: "''",
          opacity: 0.24,
          position: 'absolute',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center center',
          backgroundImage: 'url(/assets/background/overlay_4.jpg)', // Set the desired opacity (0.25 in this case)
        },
        // ...bgGradient({
        //   color: alpha(
        //     theme.palette.background.default,
        //     theme.palette.mode === 'light' ? 0.88 : 0.94
        //   ),
        //   imgUrl: '/assets/background/overlay_2.jpg',
        // }),
        // width: 1,
        // mx: 'auto',
        // maxWidth: 480,
        // px: { xs: 2, md: 8 },
        // pt: { xs: 15, md: 20 },
        // pb: { xs: 15, md: 0 },
      }}
    >
      {children}
    </Stack>
  );

  const handleWindowSize = () => {
    if (screen1024Up) {
      return '15rem';
    }
    return '5rem';
  };

  const renderSection = (
    <Stack
      // flexGrow={1}
      spacing={1}
      alignItems="center"
      justifyContent="center"
      flexDirection="row"
      sx={{
        mt: 5,
        //   pt: 5,
        //   pb: 5,
      }}
    >
      <Stack>
        <Typography
          sx={{
            fontSize: mdUp ? '42px' : '32px',
            fontWeight: '600',
            letterSpacing: '-0.4px',
            color: 'white',
            textAlign: 'center',
          }}
        >
          Register as a {name}
        </Typography>
        {mdUp && (
          <Typography
            sx={{
              fontSize: '22px',
              fontWeight: '500',
              lineHeight: '32px',
              color: 'rgba(255, 255, 255, 0.50)',
              // mx: mdUp ? '15rem' : '1rem',
              // mx: screen1024Up ? '5rem' : mdUp ? '15rem' : '1rem',
              mx: handleWindowSize(),
              my: '1rem',
              textAlign: 'center',
            }}
          >
            {/* Join us in our mission to empower future innovators and technologists. As a partner,
          you'll have the opportunity to collaborate, contribute, and make a meaningful impact in
          the world of coding, robotics, and technology education. Together, we can shape the
          future. */}
            {text}
          </Typography>
        )}
      </Stack>
    </Stack>
  );

  return (
    <Stack component="main" direction="column">
      <Stack
        sx={{
          minHeight: '110vh',
          width: '100%',
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          // position: 'absolute',
        }}
      >
        {renderLogo}
        {renderSection}
        {/* {mdUp && renderSection} */}
      </Stack>

      {renderContent}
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
