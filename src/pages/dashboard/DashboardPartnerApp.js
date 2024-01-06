import { useEffect } from 'react';
import { useSnackbar } from 'notistack';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import { Container } from '@mui/material';

import { getUserProfile } from 'src/server/api/auth';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  getDashboardData,
  getPartnerSalesChartData,
  getPartnerEarningChartData,
} from 'src/server/api/dashboard';

import { useSettingsContext } from 'src/components/settings';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import PartnerDashboardContent from 'src/sections/app/partner';

// components

// action

// sections

// ----------------------------------------------------------------------

export default function DashboardPartnerApp() {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const { dashLoading } = useSelector((state) => ({
    dashLoading: state.dashboard.loading,
  }));

  useEffect(() => {
    const credentials = {
      enqueueSnackbar,
    };
    dispatch(getDashboardData(credentials));
    dispatch(getPartnerEarningChartData(credentials));
    dispatch(getPartnerSalesChartData(credentials));
    dispatch(getUserProfile(credentials));
  }, [dispatch, enqueueSnackbar]);

  const settings = useSettingsContext();

  return (
    <>
      <MetaHelmet title="Dashboard" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'} sx={{ mt: 4 }}>
        {!dashLoading ? <PartnerDashboardContent /> : <DashboardLoading />}
      </Container>
    </>
  );
}
