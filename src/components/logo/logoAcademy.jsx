import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import { useLocation } from 'react-router';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';

import logoDarkPng from 'src/assets/logo/logo_dark.png';
import logoWhitePng from 'src/assets/logo/logo_white.png';
import logoSmDarkPng from 'src/assets/logo/logo_sm_dark.png';
import logoSmWhitePng from 'src/assets/logo/logo_sm_white.png';

import Image from '../image';
import { useSettingsContext } from '../settings';

// ----------------------------------------------------------------------

const LogoAcademy = forwardRef(({ disabledLink = false, theme, color, sx, ...other }, ref) => {
  const settings = useSettingsContext();
  const location = useLocation();
  // const params = useParams();
  const selectedLogo = color === 'light' ? logoWhitePng : logoDarkPng;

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
          ref={ref}
          component="div"
          sx={{
            width: 130,
            height: 40,
            display: 'inline-flex',
            ...sx,
          }}
          {...other}
        >
          <Image objectFit="contain" alt="logo" src={selectedLogo} />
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
          ref={ref}
          component="div"
          sx={{
            width: 130,
            height: 40,
            display: 'inline-flex',
            ...sx,
          }}
          {...other}
        >
          <Image objectFit="contain" alt="logo" src={logoWhitePng} />
        </Box>
      )}
    </>
  );

  if (disabledLink) {
    return logoLight;
  }

  console.log(paths.auth.exams);

  console.log(location.pathname);

  // const handleLogoRoute = () => {
  //   switch (location?.pathname) {
  //     case `${paths.public.academy_landing}/home`:
  //     case `${paths.public.course_view(params?.id)}`:
  //       return paths.public.academy_landing;
  //     case paths.auth.login_academy:
  //       return paths.auth.login_academy;
  //     case paths.auth.academy_registration:
  //       return paths.auth.academy_registration;
  //     default:
  //       return paths.auth.exams;
  //   }
  // };

  return (
    <>
      {theme === 'dark' ? (
        <Link
          component={RouterLink}
          href={paths.public.academy_landing}
          // href={
          //   location?.pathname === `${paths.public.academy_landing}/home` ||
          //   location?.pathname === paths.public.course_view(params?.id)
          //     ? paths.public.academy_landing
          //     : paths.auth.exams
          // }
          sx={{ display: 'contents' }}
        >
          {logoDark}
        </Link>
      ) : (
        <Link
          component={RouterLink}
          href={paths.public.academy_landing}
          // href={
          //   location?.pathname === `${paths.public.academy_landing}/home` ||
          //   location?.pathname === paths.public.course_view(params?.id)
          //     ? paths.public.academy_landing
          //     : paths.auth.exams
          // }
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
