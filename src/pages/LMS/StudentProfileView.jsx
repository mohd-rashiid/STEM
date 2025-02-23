import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { Box, Typography } from '@mui/material';
import Container from '@mui/material/Container';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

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
    icon: <Iconify icon="solar:user-id-bold" width={24} />,
  },
  {
    value: 'certificates',
    label: 'Certificates',
    icon: <Iconify icon="solar:user-id-bold" width={24} />,
  },
  {
    value: 'resources',
    label: 'Resources',
    icon: <Iconify icon="solar:user-id-bold" width={24} />,
  },

];

// ----------------------------------------------------------------------

export default function StudentProfileView() {
  const settings = useSettingsContext();
  const [currentTab, setCurrentTab] = useState('profile');

  const handleChangeTab = useCallback((event, newValue) => {
    setCurrentTab(newValue);
  }, []);

  return (
    <Box sx={{ backgroundColor: '#EBEDF0' }}>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        {/* Tab Navigation */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: '24px', mt: 4 }}>Account</Typography>
            <Box sx={{ width: '100%', maxWidth: 800, mt: 5 }}>
              {' '}
              {/* Control width of Tabs and content */}
              <Tabs
                value={currentTab}
                onChange={handleChangeTab}
                sx={{ mb: { xs: 3, md: 5 }, width: '100%' }} // Ensure Tabs take full width of parent
              >
                {TABS.map((tab) => (
                  <Tab key={tab.value} label={tab.label} icon={tab.icon} value={tab.value} />
                ))}
              </Tabs>
              {/* Tab Content */}
              <Box
                sx={{
                  mt: 2,
                  width: { xs: 450, md: 700, lg: 750 },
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
        </Box>
      </Container>
    </Box>
  );
}
