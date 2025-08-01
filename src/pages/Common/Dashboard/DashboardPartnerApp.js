import { useSnackbar } from 'notistack';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import { Container } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getPartnerProfile } from 'src/server/api/partner';
import {
  getDashboardData,
  getProductSoldCounts,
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
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const { role } = useGetRoles();

  const { dashLoading } = useSelector((state) => ({
    dashLoading: state.dashboard.loading,
  }));

  useEffect(() => {
    const credentials = {
      enqueueSnackbar,
    };
    dispatch(getDashboardData(credentials));
  }, [dispatch, enqueueSnackbar]);

  useEffect(() => {
    const credentials = {
      enqueueSnackbar,
    };
    dispatch(getProductSoldCounts(credentials));
  }, [dispatch, enqueueSnackbar]);

  useEffect(() => {
    const credentialsYear = {
      enqueueSnackbar,
      year: selectedYear,
    };

    dispatch(getPartnerEarningChartData(credentialsYear));
    dispatch(getPartnerSalesChartData(credentialsYear));
  }, [dispatch, enqueueSnackbar, selectedYear]);

  const settings = useSettingsContext();

  useEffect(() => {
    const credentials = {
      enqueueSnackbar,
    };
    if (role === 'partner') {
      dispatch(getPartnerProfile(credentials));
    }
  }, [dispatch, enqueueSnackbar, role]);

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
