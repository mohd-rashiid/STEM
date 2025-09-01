import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { Box, Typography } from '@mui/material';
import Container from '@mui/material/Container';

// import useResponsive from 'src/hooks/useResponsive';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';

import StudentResourses from './StudentResourses';
import StudentCourseOrders from './StudentCourseOrders';
import StudentCertificateList from './StudentCertificate';
import AccountGeneral from '../Common/Auth/profile/account-general';
import AccountChangePassword from '../Common/Auth/profile/account-change-password';

// ----------------------------------------------------------------------

const TABS = [
  {
    value: 'profile',
    label: 'Profile',
    icon: <Iconify icon="solar:user-id-bold" width={24} />,
  },
  {
    value: 'my-orders',
    label: 'My Orders',
    icon: <Iconify icon="solar:document-text-bold" width={22} />,
  },
  {
    value: 'certificates',
    label: 'Certificates',
    icon: <Iconify icon="mdi:certificate" width={24} />,
  },
  {
    value: 'resources',
    label: 'Resources',
    icon: <Iconify icon="solar:folder-with-files-bold" width={22} />,
  },
];

// ----------------------------------------------------------------------

export default function StudentProfileView() {
  const { isMobile } = useDevice();
  const settings = useSettingsContext();
  const [currentTab, setCurrentTab] = useState('profile');

  const handleChangeTab = useCallback((event, newValue) => {
    setCurrentTab(newValue);
  }, []);

  return (
    <Box sx={{ backgroundColor: '#EBEDF0', py: { xs: 4, md: 6 } }}>
      <Container
        maxWidth={settings.themeStretch ? false : 'lg'}
        sx={{ px: { xs: 2, sm: 3, md: 4 } }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Typography
            sx={{ fontWeight: 700, fontSize: '24px', mt: isMobile ? 3 : 2, textAlign: 'center' }}
          >
            Account
          </Typography>

          <Box sx={{ width: '100%', maxWidth: 800, mt: 4 }}>
            <Tabs
              value={currentTab}
              onChange={handleChangeTab}
              variant="scrollable"
              scrollButtons
              allowScrollButtonsMobile
              sx={{
                mb: { xs: 3, md: 5 },
                width: '100%',
              }}
            >
              {TABS.map((tab) => (
                <Tab
                  key={tab.value}
                  label={tab.label}
                  icon={tab.icon}
                  value={tab.value}
                  iconPosition="start"
                  sx={{
                    minHeight: 48,
                    px: { xs: 1, sm: 2 },
                    fontSize: { xs: '0.75rem', sm: '0.875rem' },
                  }}
                />
              ))}
            </Tabs>

            <Box
              sx={{
                mt: 2,
                width: '100%',
                px: { xs: 0, sm: 1 },
              }}
            >
              {currentTab === 'profile' && <AccountGeneral />}
              {currentTab === 'security' && <AccountChangePassword />}
              {currentTab === 'resources' && <StudentResourses />}
              {currentTab === 'certificates' && <StudentCertificateList />}
              {currentTab === 'my-orders' && <StudentCourseOrders />}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
