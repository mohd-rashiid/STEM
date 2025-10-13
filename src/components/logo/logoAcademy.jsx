import PropTypes from 'prop-types';
import { forwardRef } from 'react';
// import { useLocation } from 'react-router';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';

// import logoDarkPng from 'src/assets/logo/logo_dark.png';
import logoWhitePng from 'src/assets/logo/logo_white.png';
import logoSmDarkPng from 'src/assets/logo/logo_sm_dark.png';
import logoSmWhitePng from 'src/assets/logo/logo_sm_white.png';
import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';
import logoAcademy from 'src/assets/logo/Academy_logo.png';

import Image from '../image';
import { useSettingsContext } from '../settings';

// ----------------------------------------------------------------------

const LogoAcademy = forwardRef(({ disabledLink = false, theme, color, sx, ...other }, ref) => {
  const settings = useSettingsContext();
  const { isMobile } = useDevice();

  // const location = useLocation();
  // const selectedLogo = color === 'light' ? logoWhitePng : logoDarkPng;

  const logoLight = (
    <>
      {settings?.themeLayout === 'mini' ? (
        <Box
          ref={ref}
          component="div"
          sx={{
            width: '60%',
            height: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...sx,
          }}
          {...other}
        >
          <Image alt="logo" src={logoSmDarkPng} />
        </Box>
      ) : (
        <Box
          sx={{
            height: isMobile ? 40 : 80, // wrapper fixed height
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
          }}
        >
          <Box
            ref={ref}
            component="div"
            sx={{
              width: 220,
              height: isMobile ? 40 : 80, // large logo height
              display: 'inline-flex',
              alignItems: 'center',
              ...sx,
            }}
            {...other}
          >
            <Image objectFit="contain" alt="logo" src={logoAcademy} />
          </Box>
        </Box>
      )}
    </>
  );

  const logoDark = (
    <>
      {settings?.themeLayout === 'mini' ? (
        <Box
          ref={ref}
          component="div"
          sx={{
            width: '60%',
            height: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...sx,
          }}
          {...other}
        >
          <Image alt="logo" src={logoSmWhitePng} />
        </Box>
      ) : (
        <Box
          sx={{
            height: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
          }}
        >
          <Box
            ref={ref}
            component="div"
            sx={{
              width: 130,
              height: 40,
              display: 'inline-flex',
              alignItems: 'center',
              ...sx,
            }}
            {...other}
          >
            <Image objectFit="contain" alt="logo" src={logoWhitePng} />
          </Box>
        </Box>
      )}
    </>
  );

  if (disabledLink) {
    return logoLight;
  }

  return (
    <>
      {theme === 'dark' ? (
        <Link
          component={RouterLink}
          href={paths.public.academy_landing}
          sx={{ display: 'contents' }}
        >
          {logoDark}
        </Link>
      ) : (
        <Link
          component={RouterLink}
          href={paths.public.academy_landing}
          sx={{ display: 'contents' }}
        >
          {settings.themeMode === 'light' ? logoLight : logoDark}
        </Link>
      )}
    </>
  );
});

LogoAcademy.propTypes = {
  disabledLink: PropTypes.bool,
  sx: PropTypes.object,
  color: PropTypes.any,
  theme: PropTypes.any,
};

export default LogoAcademy;
