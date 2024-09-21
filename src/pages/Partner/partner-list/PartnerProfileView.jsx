import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import { paths } from 'src/routes/routes/paths';

import { _userAbout, _userFeeds } from 'src/_mock';
import { getPartnerDetails } from 'src/server/api/partner';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import ProfileHome from 'src/sections/partner/profile-home';
import ProfileCover from 'src/sections/partner/profile-cover';

import PartnerSaleListView from '../sale/SaleListView';
import PartnerUpdatePage from './PartnerUpdateViewPage';
import EarningListView from '../earning/Earning-list-view';

// ----------------------------------------------------------------------



// ----------------------------------------------------------------------

export default function PartnerProfileView() {
  const settings = useSettingsContext();
  const params = useParams();
  const dispatch = useDispatch();
  const partnerId = params.id;
  const { role } = useGetRoles();



  const { partnerDetails } = useSelector((state) => ({
    partnerDetails: state.partner.partnerDetails,
  }));

  const [currentTab, setCurrentTab] = useState('profile');
  const handleChangeTab = useCallback((event, newValue) => {
    setCurrentTab(newValue);
  }, []);

  useEffect(() => {
    const credentials = {
      partnerId,
      dispatch,
    };
    dispatch(getPartnerDetails(credentials));
  }, [dispatch, partnerId]);

  const email = <>{partnerDetails?.email}</>;

  const TABS = [
    {
      value: 'profile',
      label: 'Profile',
      icon: <Iconify icon="solar:user-id-bold" width={24} />,
    },
    {
      value: 'sales',
      label: 'Sales',
      icon: <MonetizationOnIcon />,
    },
    {
      value: 'earning',
      label: 'Earning',
      icon: <AccountBalanceWalletIcon />,
    },
   
  ];

  if(role === 'super_admin'){
    TABS.push( {
      value: 'update',
      label: 'Update Details',
      icon: <Iconify icon="solar:users-group-rounded-bold" width={24} />,
    },)
  }

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <CustomBreadcrumbs
        heading="Partner Details"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Partners', href: paths.dashboard.partner },
          { name: partnerDetails?.name },
        ]}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <Card
        sx={{
          mb: 3,
          height: 170,
        }}
      >
        <ProfileCover
          role={email}
          name={`${partnerDetails?.name}`}
          avatarUrl=""
          coverUrl={_userAbout.coverUrl}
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
                md: 'flex-end',
              },
            },
          }}
        >
          {TABS.map((tab) => (
            <Tab key={tab.value} value={tab.value} icon={tab.icon} label={tab.label} />
          ))}
        </Tabs>
      </Card>

      {currentTab === 'profile' && <ProfileHome info={_userAbout} posts={_userFeeds} />}
      {currentTab === 'sales' && <PartnerSaleListView minimal partnerId={partnerId} />}
      {currentTab === 'earning' && <EarningListView minimal partnerId={partnerId} />}
      {currentTab === 'update' && <PartnerUpdatePage setCurrentTab={setCurrentTab} />}
    </Container>
  );
}
