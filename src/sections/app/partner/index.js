import { useSelector } from 'react-redux';

import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

import { BookingIllustration, CheckInIllustration } from 'src/assets/illustrations';

import PartnerStatistics from './partner-statistics';
import PartnerWidgetSummary from './partner-widget-summary';
import PartnerCheckInWidgets from './partner-check-in-widgets';

// ----------------------------------------------------------------------

const SPACING = 3;

export default function OverviewBookingView() {
  const theme = useTheme();
  const { loading, dashboardData, earningsChartData, salesChart } = useSelector((state) => ({
    dashboardData: state.dashboard.dashboardData,
    loading: state.dashboard.loading,
    earningsChartData: state.dashboard.earningsChart,
    salesChart: state.dashboard.salesChart,
  }));

  const averageSales =
    dashboardData?.totalSalesCount && dashboardData?.totalSalesValue
      ? dashboardData.totalSalesValue / dashboardData.totalSalesCount
      : 0;

  const averageEarnings =
    dashboardData?.totalEarningsCount && dashboardData?.totalEarningsValue
      ? dashboardData.totalEarningsValue / dashboardData.totalEarningsCount
      : 0;

  console.log(earningsChartData);

  return (
    <Grid container spacing={SPACING} disableEqualOverflow>
      <Grid container xs={12}>
        <Grid container xs={12} md={8}>
          <Grid xs={12}>
            <PartnerCheckInWidgets
              chart={{
                series: [
                  {
                    label: 'Total Sales',
                    label1: 'Sales',
                    percent: averageSales / 100,
                    total: dashboardData?.totalSalesValue,
                  },
                  {
                    label: 'Total Earnings',
                    label1: 'Earnings',
                    percent: averageEarnings / 100,
                    total: dashboardData?.totalEarningsValue,
                  },
                ],
              }}
            />
          </Grid>
          {earningsChartData && salesChart && (
            <Grid xs={12}>
              <PartnerStatistics
                title="Statistics"
                subheader="Statistics on sales and earnings for the current year"
                chart={{
                  colors: [theme.palette.warning.light, theme.palette.success.main],
                  categories: [
                    'Jan',
                    'Feb',
                    'Mar',
                    'Apr',
                    'May',
                    'Jun',
                    'Jul',
                    'Aug',
                    'Sep',
                    'Oct',
                    'Nov',
                    'Dec',
                  ],
                  series: [
                    {
                      type: 'Month',
                      data: [
                        {
                          name: 'Sales',
                          data: earningsChartData || [],
                        },
                        {
                          name: 'Earnings',
                          data: salesChart || [],
                        },
                      ],
                    },
                  ],
                }}
              />
            </Grid>
          )}
        </Grid>
        <Grid justifyContent="space-between" alignItems="start" xs={12} md={4}>
          <Grid xs={12} md={12} mb={3}>
            <PartnerWidgetSummary
              title="Today Sales"
              subTitle="Total"
              today={dashboardData?.todaySalesCount}
              total={dashboardData?.totalSalesCount}
              icon={<BookingIllustration />}
            />
          </Grid>

          <Grid xs={12} md={12}>
            <PartnerWidgetSummary
              title="Today Earnings"
              today={dashboardData?.todayEarningsCount}
              subTitle="Total"
              total={dashboardData?.totalEarningsCount}
              icon={<CheckInIllustration />}
            />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
}
