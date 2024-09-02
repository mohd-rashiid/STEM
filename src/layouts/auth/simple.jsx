import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

import { useResponsive } from 'src/hooks/use-responsive';

import { bgGradient } from 'src/theme/css';
import { CLIENT_NAME } from 'src/config-global';

import Logo from 'src/components/logo';

// ----------------------------------------------------------------------

export default function SimpleLayout({ children, image, name }) {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

  const renderLogo = (
    <Logo
      sx={{
        zIndex: 9,
        position: 'absolute',
        m: { xs: 2, md: 5 },
      }}
    />
  );

  const renderContent = (
    <Stack
      sx={{
        ...bgGradient({
          color: alpha(
            theme.palette.background.default,
            theme.palette.mode === 'light' ? 0.88 : 0.94
          ),
          imgUrl: '/assets/background/overlay_2.jpg',
        }),
        width: 1,
        mx: 'auto',
        // maxWidth: 480,
        px: { xs: 2, md: 8 },
        pt: { xs: 15, md: 20 },
        pb: { xs: 15, md: 0 },
      }}
    >
      {children}
    </Stack>
  );

  const renderSection = (
    <Stack
      flexGrow={1}
      spacing={10}
      alignItems="center"
      justifyContent="center"
      flexDirection="row"
      sx={{
        mt: 5,
        pt: 5,
        pb: 5,
      }}
    >
      <Stack>
        <Typography variant="h4">Register as a {name}</Typography>
        <Typography variant="h6">India‘s biggest STEM provider solutions</Typography>
        <Typography variant="body2" color="orange">
          Powered by {CLIENT_NAME}
        </Typography>
      </Stack>
      <Box
        component="img"
        alt="auth"
        src={image}
        sx={{
          borderRadius: '7px',
          maxWidth: {
            xs: 480,
            lg: 560,
            xl: 720,
          },
        }}
      />
    </Stack>
  );

  return (
    <Stack
      component="main"
      direction="column"
      sx={{
        minHeight: '100vh',
      }}
    >
      {renderLogo}

      {mdUp && renderSection}

      {renderContent}
    </Stack>
  );
}

SimpleLayout.propTypes = {
  children: PropTypes.node,
  image: PropTypes.string,
  name: PropTypes.string,
};
