import { useSelector } from 'react-redux';

// @mui
import { Container, Typography } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { useSettingsContext } from 'src/components/settings';
import DashboardLoading from 'src/components/loading/DashboardLoading';

// components

// action

// sections

// ----------------------------------------------------------------------

export default function DashboardMemberApp() {
  const { dashLoading } = useSelector((state) => ({
    dashLoading: state.dashboard.loading,
  }));

  const settings = useSettingsContext();

  return (
    <>
      <MetaHelmet title="Dashboard" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'} sx={{ mt: 4 }}>
        {!dashLoading ? (
          <>
            <Typography variant="body2" color="error">
              Member Dashboard Loading.....
            </Typography>
            {/* <DashboardContent setSelectedYear={setSelectedYear} selectedYear={selectedYear} /> */}
          </>
        ) : (
          <DashboardLoading />
        )}
      </Container>
    </>
  );
}
