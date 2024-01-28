import { useEffect } from 'react';
import { useSnackbar } from 'notistack';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import { Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getDashboardData } from 'src/server/api/dashboard';

import { useSettingsContext } from 'src/components/settings';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import DashboardContentSchool from 'src/sections/app/school/DashboardContentSchool';

// components

// action

// sections

// ----------------------------------------------------------------------

export default function DashboardSchoolApp() {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { dashLoading } = useSelector((state) => ({
    loading: state.common.loading,
    dashLoading: state.dashboard.loading,
  }));

  useEffect(() => {
    const credentials = {
      enqueueSnackbar,
    };
    dispatch(getDashboardData(credentials));
  }, [dispatch, enqueueSnackbar]);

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
