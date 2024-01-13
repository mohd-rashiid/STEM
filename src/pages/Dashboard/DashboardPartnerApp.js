import { useEffect } from 'react';
import { useSnackbar } from 'notistack';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import { Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  getDashboardData,
  getPartnerSalesChartData,
  getPartnerEarningChartData,
} from 'src/server/api/dashboard';

import { useSettingsContext } from 'src/components/settings';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import PartnerDashboardContent from 'src/sections/app/partner';
import { useState } from 'react';

// components

// action

// sections

// ----------------------------------------------------------------------

export default function DashboardPartnerApp() {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const [selectedYear, setSelectedYear] = useState('2023');
  const { dashLoading } = useSelector((state) => ({
    dashLoading: state.dashboard.loading,
  }));

  useEffect(() => {
    const credentials = {
      enqueueSnackbar,
    };
    const credentialsYear = {
      enqueueSnackbar,
      year: selectedYear,
    };
    dispatch(getDashboardData(credentials));
    dispatch(getPartnerEarningChartData(credentialsYear));
    dispatch(getPartnerSalesChartData(credentialsYear));
  }, [dispatch, enqueueSnackbar, selectedYear]);

  const settings = useSettingsContext();

  return (
    <>
      <MetaHelmet title="Dashboard" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'} sx={{ mt: 4 }}>
        {!dashLoading ? (
          <PartnerDashboardContent setSelectedYear={setSelectedYear} selectedYear={selectedYear} />
        ) : (
          <DashboardLoading />
        )}
      </Container>
    </>
  );
}
