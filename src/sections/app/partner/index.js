import { Link } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useSelector } from 'react-redux';
import CopyToClipboard from 'react-copy-to-clipboard';

import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import { Button, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { _appFeatured } from 'src/_mock';
import bag from 'src/assets/Dashboard/stack.png';
import kit from 'src/assets/Dashboard/ic-glass-buy.png';
import { SeoIllustration } from 'src/assets/illustrations';
import { BookingIllustration, CheckInIllustration } from 'src/assets/illustrations';

import EarnReward from './earn-reward';
import EarnCourse from './earn-course';
import ActiveUsers from './active-users';
import BalanceView from './balance-view';
import AllCourseShare from './all-course-share';
import AppAreaInstalled from './app-area-installed';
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
  const { enqueueSnackbar } = useSnackbar();
  const { totalSalesCount, totalSalesValue, totalEarningsValue, totalEarningsCount } =
    dashboardData;

  const averageSales = totalSalesValue / totalSalesCount;

  const averageEarnings = totalEarningsValue / totalEarningsCount;

  console.log(earningsChartData);
  console.log(salesChart);
  const handleCopy = () => {
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };
  return (
    <Grid container spacing={SPACING} disableEqualOverflow>
      <Grid container xs={12}>
        <Grid container xs={12} md={12}>
          <Grid>
            <Typography sx={{ fontWeight: '800', fontSize: '24px' }}>
              Hi, Welcome Back 👋
            </Typography>
          </Grid>
          <Grid xs={12}>
            <PartnerCheckInWidgets
              chart={{
                series: [
                  {
                    label: 'Total Sales 🤑',
                    label1: 'Today Sales',
                    percent: averageSales,
                    total: dashboardData?.totalSalesCount,
                    today: dashboardData?.todaySalesCount,
                  },
                  {
                    label: 'Total Earnings 💰',
                    label1: 'Today Earnings',
                    percent: averageEarnings,
                    total: dashboardData?.totalEarningsCount,
                    today: dashboardData?.todayEarningsCount,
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
            <Grid xs={8}>
              {/* <PartnerStatistics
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
              /> */}
              <AppAreaInstalled
                title="Area Installed"
                subheader="(+43%) than last year"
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
                      year: '2019',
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
                    {
                      year: '2020',
                      data: [
                        {
                          name: 'Asia',
                          data: [51, 35, 41, 10, 91, 69, 62, 148, 91, 69, 62, 49],
                        },
                        {
                          name: 'America',
                          data: [56, 13, 34, 10, 77, 99, 88, 45, 77, 99, 88, 77],
                        },
                      ],
                    },
                  ],
                }}
              />
            </Grid>
          )}
          <Grid xs={4}>
            <BalanceView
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
          <Grid xs={7.5}>
            <EarnReward
              title={`Earn Rewards for School Registrations!  `}
              description="Register a school directly or share your unique URL to earn rewards for each school that signs up through your link."
              img={<SeoIllustration />}
              action={
                <Stack sx={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                  <Grid sx={{ padding: '0' }}>
                    <Button
                      variant="contained"
                      component={Link}
                      to={`${paths.auth.school_registration}`}
                      color="primary"
                      sx={{ fontSize: '14px', paddingX: '10px', color: 'white' }}
                    >
                      Register School
                    </Button>
                  </Grid>
                  <Grid sx={{ padding: '0', marginLeft: '6px' }}>
                    <CopyToClipboard
                      text={`${paths.auth.school_registration}?ref='12344`}
                      onCopy={handleCopy}
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        sx={{
                          fontSize: '14px',
                          paddingX: '10px',
                          backgroundColor: '#00A76F',
                          color: 'white',
                        }}
                      >
                        Copy Url
                      </Button>
                    </CopyToClipboard>
                  </Grid>
                </Stack>
              }
            />
            {/* lkjhjk */}
            {/* <EarnReward /> */}
          </Grid>
          <Grid xs={4.5}>
            <EarnCourse />
          </Grid>
          <Grid xs={12}>
            <AllCourseShare />
          </Grid>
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
    </Grid>
  );
}
