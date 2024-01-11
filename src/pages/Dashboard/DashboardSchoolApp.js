import { useSelector } from 'react-redux';

// @mui
import { Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { useSettingsContext } from 'src/components/settings';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import DashboardContentSchool from 'src/sections/app/school/DashboardContentSchool';

// components

// action

// sections

// ----------------------------------------------------------------------

export default function DashboardAdminApp() {
  const { dashLoading } = useSelector((state) => ({
    loading: state.common.loading,
    dashLoading: state.dashboard.loading,
  }));

  // useEffect(() => {
  //   const credentials = {
  //     dispatch,
  //   };
  //   dispatch(getDashboardData(credentials));
  //   dispatch(getAuthenticatedUserApi(credentials));
  // }, [dispatch]);

  const settings = useSettingsContext();

  return (
    <>
      <MetaHelmet title="Dashboard" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'} sx={{ mt: 4 }}>
        {!dashLoading ? <DashboardContentSchool /> : <DashboardLoading />}
      </Container>
    </>
  );
}
