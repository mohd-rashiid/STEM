import PropTypes from 'prop-types';

import { Stack } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import LocalPhoneRoundedIcon from '@mui/icons-material/LocalPhoneRounded';

import labModelImage from 'src/assets/labModel/labmodel.png';

import AboutSchool from './about-school';
import SchoolDashboardCard from './school-dashboard-card';

const SPACING = 2;

export default function OverviewBookingView({ setSelectedYear, selectedYear }) {
  // const { dashboardData } = useSelector((state) => ({
  //   dashboardData: state.dashboard.dashboardData,
  // }));

  const dashboardCardData = [
    {
      label: 'School Details',
      title: 'MSP Higher Secondary School',
      description: 'Up-hill, Malappuram',
      image: labModelImage,
    },
    {
      label: 'Lab Model Details',
      title: 'Lab Model Name',
      description: 'Some description will be here as by given lol  hehe hoohoo.',
      image: labModelImage,
    },
  ];

  const aboutSchoolData = [
    {
      title: 'Uphill, Malappuram',
      icon: <LocationOnIcon fontSize="small" />,
    },
    {
      title: 'msphss@gmail.com',
      icon: <EmailRoundedIcon fontSize="small" />,
    },
    {
      title: '+91 70283 52345',
      icon: <LocalPhoneRoundedIcon fontSize="small" />,
    },
  ];

  return (
    <Grid container spacing={SPACING} disableEqualOverflow>
      <Grid xs={12}>
        <Stack direction={{ xs: 'column', md: 'row' }} sx={{ mb: 2, display: 'flex', gap: '1rem' }}>
          {dashboardCardData?.map((item, key) => (
            <SchoolDashboardCard key={key} post={item} />
          ))}
        </Stack>
      </Grid>

      <Grid md={12} xs={12}>
        <AboutSchool title="About School" data={aboutSchoolData} />
        {/* <ActiveUsers
          chart={{
            series: [
              {
                img: bag,
                label: 'Total Sales Value',
                total: dashboardData?.totalSalesValue,
                background: '#fff3da',
              },
              {
                img: kit,
                label: 'Total Earnings Value',
                total: dashboardData?.totalEarningsValue,
                background: '#fdecde',
              },
            ],
          }}
        /> */}
      </Grid>

      {/* <Grid xs={12}>
        <ActiveUsers
          chart={{
            series: [
              {
                img: bag,
                label: 'Total Sales Value',
                total: dashboardData?.totalSalesValue,
                background: '#fff3da',
              },
              {
                img: kit,
                label: 'Total Earnings Value',
                total: dashboardData?.totalEarningsValue,
                background: '#fdecde',
              },
            ],
          }}
        />
      </Grid>

      <Grid>
        <ShareLinkAllCourse />
      </Grid> */}
    </Grid>
  );
}

OverviewBookingView.propTypes = {
  setSelectedYear: PropTypes.any,
  selectedYear: PropTypes.any,
};
