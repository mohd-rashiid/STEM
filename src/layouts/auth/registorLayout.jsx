import PropTypes from 'prop-types';
import Link from '@mui/material/Link';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { alpha, useTheme } from '@mui/material/styles';
import { Button, Grid, Typography } from '@mui/material';

// ----------------------------------------------------------------------

import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import { bgGradient } from 'src/theme/css';
import { CLIENT_NAME } from 'src/config-global';

import Logo from 'src/components/logo';
export default function RegisterLayout({ children, image, name, text, route }) {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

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
            // No need for absolute positioning here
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
      sx={
        {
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
        }
      }
    >
      {children}
    </Stack>
  );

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
            fontSize: '42px',
            fontWeight: '600',
            letterSpacing: '-0.4px',
            color: 'white',
            textAlign: 'center',
            // fontFamily: 'DM Sans',
          }}
        >
          Register as a {name}
        </Typography>
        <Typography
          sx={{
            fontSize: '22px',
            fontWeight: '500',
            lineHeight: '32px',
            color: 'rgba(255, 255, 255, 0.50)',
            mx: '15rem',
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
      </Stack>
    </Stack>
  );

  return (
    <Stack component="main" direction="row">
      <Stack
        sx={{
          minHeight: '110vh',
          width: '100%',
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          position: 'absolute',
        }}
      >
        {renderLogo}

        {mdUp && renderSection}
      </Stack>
      <Stack
        sx={{
          position: 'relative',
          width: '647px',
          top: '65rem',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        {renderContent}
      </Stack>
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
