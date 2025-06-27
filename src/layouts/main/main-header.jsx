import moment from 'moment';
import PropTypes from 'prop-types';
import { useLocation } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import { Box, Button, Typography } from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useOffSetTop } from 'src/hooks/use-off-set-top';
import { useResponsive } from 'src/hooks/use-responsive';
import { useGetToken } from 'src/hooks/useHandleSessions';

import { bgBlur } from 'src/theme/css';
import { colors } from 'src/theme/colors';
import { TOKEN_PREFIX } from 'src/server/api/http';
import { getSettingsDetails } from 'src/server/api/settings';

import LogoAcademy from 'src/components/logo/logoAcademy';

import CourseSearchBar from 'src/sections/lms/searchbar';
import CourseSearchDropdown from 'src/sections/lms/searchbar/CourseSearhDropdown';
// import logoAcademy from 'src/assets/logo/Academy_logo.png'

import NavMobile from './nav/mobile';
import { HEADER } from '../config-layout';
import { navConfig } from './config-navigation';
import LoginButton from '../common/login-button';
import HeaderShadow from '../common/header-shadow';
import AccountPopover from '../common/account-popover';

// ----------------------------------------------------------------------

export default function MainHeader({ noBanner }) {
  const theme = useTheme();
  const location = useLocation();
  const router = useRouter();
  const dispatch = useDispatch();

  const mdUp = useResponsive('up', 'md');
  const mobile = useResponsive('down', 'md');
  const offsetTop = useOffSetTop(HEADER.H_DESKTOP);

  const { token } = useGetToken(TOKEN_PREFIX);
  const { settingsData } = useSelector((state) => ({
    settingsData: state.settings.settingsDetails,
  }));

  const [countdown, setCountdown] = useState('');

  // Fetch banner settings
  useEffect(() => {
    const credentials = { dispatch };
    dispatch(getSettingsDetails(credentials));
  }, [dispatch]);

  const bannerData = settingsData?.settings?.banner;

  // Countdown timer logic
  useEffect(() => {
    if (bannerData?.show_banner && bannerData?.date) {
      const targetDate = moment.utc(bannerData.date).valueOf();

      if (!targetDate || Number.isNaN(targetDate)) {
        return; // Return early if the date is invalid
      }

      // Countdown update function
      const updateCountdown = () => {
        const now = moment().valueOf(); // Current time in milliseconds
        const distance = targetDate - now;

        if (distance > 0) {
          const duration = moment.duration(distance);
          const hours = Math.floor(duration.asHours()); // Get total hours
          const minutes = duration.minutes();
          const seconds = duration.seconds();

          setCountdown(`${hours}H:${minutes}M:${seconds}S`);
        } else {
          setCountdown('Event Started');
        }
      };

      updateCountdown(); // Run immediately to avoid delay
      const interval = setInterval(updateCountdown, 1000); // Update every second

      // Cleanup interval on unmount
      // eslint-disable-next-line consistent-return
      return () => {
        clearInterval(interval);
      };
    }
  }, [bannerData]);

  // Handle button clicks
  const handleCoursesViewClick = () => {
    router.push(paths.public.student_courses);
  };

  const handleProfileViewClick = () => {
    router.push(paths.auth.student_profile);
  };

  return (
    <AppBar sx={{ backgroundColor: '#fff' }}>
      {/* Banner Section */}
      {!noBanner && bannerData?.show_banner && (
        <Stack
          display="flex"
          alignItems="center"
          justifyContent="center"
          padding={1}
          direction="row"
          sx={{ backgroundColor: '#B20000', textAlign: 'center' }}
        >
          {countdown === 'Event Started' ? (
            <Typography
              variant={mobile ? 'caption' : 'body2'}
              sx={{
                color: colors.stem_orange,
                fontStyle: 'italic',
                fontWeight: 'bold',
                marginRight: 1,
              }}
            >
              Event Started on
            </Typography>
          ) : (
            <Typography
              variant={mobile ? 'caption' : 'body2'}
              color={colors.white}
              sx={{ fontWeight: 'bold' }}
            >
              {bannerData?.banner_text} STARTS IN{' '}
              <Box component="span" sx={{ color: colors.stem_orange, fontStyle: 'italic' }}>
                {countdown}
              </Box>
              <Box component="span" sx={{ mx: 0.5, color: colors.white }}>
                or
              </Box>
            </Typography>
          )}
          <Typography
            variant={mobile ? 'caption' : 'body2'}
            sx={{
              color: colors.stem_orange,
              fontStyle: 'italic',
              fontWeight: 'bold',
            }}
          >
            {new Date(bannerData?.date).toLocaleDateString('en-GB')}
          </Typography>
        </Stack>
      )}

      {/* Main Toolbar */}
      <Toolbar
        disableGutters
        sx={{
          height: {
            xs: HEADER.H_MOBILE,
            md: HEADER.H_DESKTOP,
          },
          transition: theme.transitions.create(['height'], {
            easing: theme.transitions.easing.easeInOut,
            duration: theme.transitions.duration.shorter,
          }),
          ...(offsetTop && {
            ...bgBlur({ color: theme.palette.background.default }),
            height: {
              md: HEADER.H_DESKTOP_OFFSET,
            },
          }),
        }}
      >
        <Container
          maxWidth={location?.pathname === `${paths.public.academy_landing}/home` ? 'xl' : 'xl'}
          sx={{
            height: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          
          
          <LogoAcademy />
      
          {/* <Box component="img" src={logoAcademy} alt="Academy Logo" sx={{ height: 190 }} /> */}


          {/* Desktop Search */}
          {mdUp &&
            (location.pathname === `${paths.public.academy_landing}/home` ? (
              <CourseSearchBar />
            ) : (
              <CourseSearchDropdown />
            ))}

          {/* Buttons & Menu */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Stack alignItems="center" direction={{ xs: 'row', md: 'row-reverse' }}>
              {!token && mdUp && (
                <LoginButton
                  variant="contained"
                  sx={{ backgroundColor: colors.stem_blue, color: colors.white }}
                  title="Sign up"
                  path={paths.public.academy_regstration}
                />
              )}
              {!token && mdUp && (
                <LoginButton path={paths.public.academy_login} sx={{ color: colors.stem_blue }} />
              )}
              {token && mdUp && (
                <Button
                  onClick={handleProfileViewClick}
                  variant="outlined"
                  sx={{ mr: 1, color: colors.stem_blue, width: 'max-content' }}
                >
                  Account
                </Button>
              )}
              {token && mdUp && (
                <Button
                  onClick={handleCoursesViewClick}
                  variant="outlined"
                  sx={{ mr: 1, color: colors.stem_blue, width: 'max-content' }}
                >
                  My Learning
                </Button>
              )}
              {!mdUp && <NavMobile data={navConfig} />}
            </Stack>
            {token && <AccountPopover />}
          </Box>
        </Container>
      </Toolbar>

      {/* Mobile Search - Under Toolbar */}
      {!mdUp && (
        <Box sx={{ px: 2, py: 1, backgroundColor: '#fff' }}>
          {location.pathname === `${paths.public.academy_landing}/home` ? (
            <CourseSearchBar />
          ) : (
            <CourseSearchDropdown />
          )}
        </Box>
      )}

      {/* Header Shadow */}
      {offsetTop && <HeaderShadow />}
    </AppBar>
  );
}

MainHeader.propTypes = {
  noBanner: PropTypes.any,
};
