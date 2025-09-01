// import { useState, useCallback } from 'react';

// import Tab from '@mui/material/Tab';
// import Tabs from '@mui/material/Tabs';
// import Container from '@mui/material/Container';

// import Iconify from 'src/components/iconify';
// import { useSettingsContext } from 'src/components/settings';

// import AccountGeneral from '../Common/Auth/profile/account-general';
// import AccountChangePassword from '../Common/Auth/profile/account-change-password';

// // ----------------------------------------------------------------------

// const TABS = [
//   {
//     value: 'general',
//     label: 'General',
//     icon: <Iconify icon="solar:user-id-bold" width={24} />,
//   },

//   {
//     value: 'security',
//     label: 'Security',
//     icon: <Iconify icon="ic:round-vpn-key" width={24} />,
//   },
// ];

// // ----------------------------------------------------------------------

// export default function StudentProfileView() {
//   // const location = useLocation();
//   const settings = useSettingsContext();

//   const [currentTab, setCurrentTab] = useState('general');

//   const handleChangeTab = useCallback((event, newValue) => {
//     setCurrentTab(newValue);
//   }, []);

//   // useEffect(() => {
//   //   if (location?.hash) {
//   //     const hash = location?.hash?.split('#')[1];
//   //     setCurrentTab(hash);
//   //   }
//   // }, [location?.hash]);

//   // console.log(currentTab);

//   return (
//     <Container maxWidth={settings.themeStretch ? false : 'lg'}>
//       <>
//         <Tabs
//           value={currentTab}
//           onChange={handleChangeTab}
//           sx={{
//             mb: { xs: 3, md: 5 },
//           }}
//         >
//           {TABS.map((tab) => (
//             <Tab key={tab.value} label={tab.label} icon={tab.icon} value={tab.value} />
//           ))}
//         </Tabs>

//         {currentTab === 'general' && <AccountGeneral />}

//         {currentTab === 'security' && <AccountChangePassword />}
//       </>
//     </Container>
//   );
// }
