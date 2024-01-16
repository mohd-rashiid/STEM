import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useSelector } from 'react-redux';

import { Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

import bag from 'src/assets/Dashboard/stack.png';
import kit from 'src/assets/Dashboard/ic-glass-buy.png';
import coin from 'src/assets/Dashboard/Coin Bag-small.png';
import desktop from 'src/assets/Dashboard/Desktop computer graph-small.png';
import ShareLinkAllCourse from 'src/pages/Common/ShareLinkAllCourse/shareLinkAllCourse';

import ActiveUsers from './active-users';
import BalanceView from './balance-view';
import AppAreaInstalled from './app-area-installed';
import PartnerCheckInWidgets from './partner-check-in-widgets';
// ----------------------------------------------------------------------

const SPACING = 2;

export default function OverviewBookingView({ setSelectedYear, selectedYear }) {
  const theme = useTheme();
  const { loading, dashboardData, earningsChartData, salesChart } = useSelector((state) => ({
    dashboardData: state.dashboard.dashboardData,
    loading: state.dashboard.loading,
    earningsChartData: state.dashboard.earningsChart,
    salesChart: state.dashboard.salesChart,
  }));
  const { enqueueSnackbar } = useSnackbar();
  const { totalSalesCount, totalSalesValue, totalEarningsValue, totalEarningsCount } =
    dashboardData;

  const averageSales = totalSalesValue / totalSalesCount;

  const averageEarnings = totalEarningsValue / totalEarningsCount;
  // Initial selected year

  // console.log(selectedYear);
  const handleYearChange = (event) => {
    const newYear = event.target.value;
    setSelectedYear(newYear);
  };
  const totalSold = (dashboardData?.totalSoldCount?.totalSchoolSoldCount ?? 0) +
  (dashboardData?.totalSoldCount?.totalCourseSoldCount ?? 0) +
  (dashboardData?.totalSoldCount?.totalProductSoldCount ?? 0);  return (
    <Grid container spacing={SPACING} disableEqualOverflow>
      <Grid>
        <Typography sx={{ fontWeight: '800', fontSize: '24px' }}>Hi, Welcome Back 👋</Typography>
      </Grid>
      <Grid xs={12}>
        <PartnerCheckInWidgets
          chart={{
            series: [
              {
                label: 'Total Sales',
                label1: 'Today',
                percent: averageSales,
                total: dashboardData?.totalSalesCount,
                today: dashboardData?.todaySalesCount,
                img: desktop,
              },
              {
                label: 'Total Earnings',
                label1: 'Today',
                percent: averageEarnings,
                total: dashboardData?.totalEarningsCount,
                today: dashboardData?.todayEarningsCount,

                img: coin,
              },
            ],
          }}
        />
      </Grid>
      <Grid xs={12}>
        <ActiveUsers
          chart={{
            series: [
              {
                img: bag,
                label: 'Total Sales Value',
                total: dashboardData?.totalSalesValue,
                background:
                  'linear-gradient(135deg, rgba(244, 153, 53, 0.8) 0%, rgba(238, 130, 54, 0.16) 100%)',
              },
              {
                img: kit,
                label: 'Total Earnings Value',
                total: dashboardData?.totalEarningsValue,
                background:
                  'linear-gradient(135deg, rgba(255, 214, 102, 0.8) 0%, rgba(255, 171, 0, 0.16) 100%)',
              },
            ],
          }}
        />
      </Grid>
      {earningsChartData && salesChart && (
        <>
          {/* <Grid item xs={12}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6">Select Year:</Typography>
                  <Select value={selectedYear} onChange={handleYearChange}>
                    {availableYears.map((year) => (
                      <MenuItem key={year} value={year}>
                        {year}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
              </Grid> */}
          <Grid item md={8} xs={12}>
            <AppAreaInstalled
              selectedYear={selectedYear}
              handleYearChange={handleYearChange}
              title="Yearly Sales & Earnings"
              subheader={`sales & earnings of the year ${selectedYear}`}
              chart={{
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
                    year: selectedYear,
                    data: [
                      {
                        name: 'Total Sales',
                        data: earningsChartData || [],
                      },
                      {
                        name: 'Total Earnings',
                        data: salesChart || [],
                      },
                    ],
                  },
                ],
              }}
            />
          </Grid>
        </>
      )}

      <Grid md={4} xs={12}>
        <BalanceView
          earningsChartData={earningsChartData}
          percentageIncrement={dashboardData?.percentageIncrement}
          incrementBalance={dashboardData?.incrementBalance}
          totalProduct={dashboardData?.totalSoldCount?.totalProductSoldCount}
          totalCourse={dashboardData?.totalSoldCount?.totalCourseSoldCount}
          totalSchool={dashboardData?.totalSoldCount?.totalSchoolSoldCount}
          totalSold={totalSold}
          chart={{
            series: [
              {
                img: bag,
                label: 'Total Sales Value',
                total: dashboardData?.totalSalesValue,
                background:
                  'linear-gradient(135deg, rgba(244, 153, 53, 0.8) 0%, rgba(238, 130, 54, 0.16) 100%)',
              },
              {
                img: kit,
                label: 'Total Earnings Value',
                total: dashboardData?.totalEarningsValue,
                background:
                  'linear-gradient(135deg, rgba(255, 214, 102, 0.8) 0%, rgba(255, 171, 0, 0.16) 100%)',
              },
            ],
          }}
        />
      </Grid>

      <Grid>
        <ShareLinkAllCourse />
      </Grid>
      {/* <Grid justifyContent="space-between" alignItems="start" xs={12} md={4}>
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
        </Grid> */}
    </Grid>
  );
}

OverviewBookingView.propTypes = {
  setSelectedYear: PropTypes.any,
  selectedYear: PropTypes.any,
};
