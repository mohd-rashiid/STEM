import { useSelector } from 'react-redux';
import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import { Box, Stack, Typography } from '@mui/material';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import VerifiedIcon from '@mui/icons-material/Verified';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

import { useMockedUser } from 'src/hooks/use-mocked-user';

import { _userAbout } from 'src/_mock';
import schoolImage from 'src/assets/labModel/school.png';

import Iconify from 'src/components/iconify';

// import ProfileHome from '../profile-home';
import ProfileCover from './profileCover';
import ProfileDetails from './ProfileDetails';

// ----------------------------------------------------------------------

const TABS = [
  {
    value: 'profile',
    label: 'Profile',
    icon: <Iconify icon="solar:user-id-bold" width={24} />,
  },
  // {
  //   value: 'followers',
  //   label: 'Followers',
  //   icon: <Iconify icon="solar:heart-bold" width={24} />,
  // },
  // {
  //   value: 'friends',
  //   label: 'Friends',
  //   icon: <Iconify icon="solar:users-group-rounded-bold" width={24} />,
  // },
  // {
  //   value: 'gallery',
  //   label: 'Gallery',
  //   icon: <Iconify icon="solar:gallery-wide-bold" width={24} />,
  // },
];

// ----------------------------------------------------------------------

export default function SchoolProfileView() {
  const { user } = useMockedUser();

  const { schoolUserProfile } = useSelector((state) => ({
    schoolUserProfile: state.schoolUser.schoolUserProfile,
  }));

  const [currentTab, setCurrentTab] = useState('profile');

  const handleChangeTab = useCallback((event, newValue) => {
    setCurrentTab(newValue);
  }, []);

  return (
    <Stack>
      <Card
        sx={{
          mb: 3,
          height: 290,
        }}
      >
        <ProfileCover
          role={_userAbout.role}
          name={schoolUserProfile?.school?.name}
          avatarUrl={user?.photoURL}
          coverUrl={schoolImage}
        />
        <Tabs
          value={currentTab}
          onChange={handleChangeTab}
          sx={{
            width: 1,
            bottom: 0,
            zIndex: 9,
            position: 'absolute',
            bgcolor: 'background.paper',
            [`& .${tabsClasses.flexContainer}`]: {
              pr: { md: 3 },
              justifyContent: {
                sm: 'center',
                md: 'space-between',
              },
            },
          }}
        >
          {schoolUserProfile?.is_subscribed ? (
            <Box display="flex" alignItems="center" justifyContent="flex-start" pl="24px">
              <VerifiedIcon fontSize="large" sx={{ pr: '8px', color: '#1877F2' }} />
              <Typography fontSize={14} fontWeight={600} color="#1877F2">
                Subscribed
              </Typography>
            </Box>
          ) : (
            <Box display="flex" alignItems="center" justifyContent="flex-start" pl="24px">
              <InfoOutlinedIcon fontSize="large" sx={{ pr: '8px', color: '#B76E00' }} />
              <Typography fontSize={14} fontWeight={600} color="#B76E00">
                Not Subscribed
              </Typography>
            </Box>
          )}
          {TABS.map((tab) => (
            <Tab key={tab.value} value={tab.value} icon={tab.icon} label={tab.label} />
          ))}
        </Tabs>
      </Card>
      {currentTab === 'profile' && <ProfileDetails info={schoolUserProfile} />}
    </Stack>
  );
}
