import { useDispatch, useSelector } from 'react-redux';

// @mui
import { Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { useSettingsContext } from 'src/components/settings';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import DashboardContent from 'src/sections/app/DashboardContent';

// components

// action

// sections

// ----------------------------------------------------------------------

export default function DashboardAdminApp() {
  const dispatch = useDispatch();

  const { loading, dashLoading } = useSelector((state) => ({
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
        {!dashLoading ? <DashboardContent /> : <DashboardLoading />}
      </Container>
    </>
  );
}
