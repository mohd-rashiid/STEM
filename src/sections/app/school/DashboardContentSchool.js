import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

import { Stack } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import LocalPhoneRoundedIcon from '@mui/icons-material/LocalPhoneRounded';

import classIcon from 'src/assets/labModel/stack.png';
import divisionIcon from 'src/assets/labModel/stack1.png';

import AboutSchool from './about-school';
import AlertCenter from './alert-center';
import ClassAndDivision from './class-division';
import CourseStatistics from './courseStatistics';
import SchoolDashboardCard from './school-dashboard-card';
import CourseProgressionChart from './courseProgressionChart';

const SPACING = 2;

export default function OverviewBookingView({ setSelectedYear, selectedYear }) {
  const { dashboardData, schoolUserProfile } = useSelector((state) => ({
    dashboardData: state.dashboard.dashboardData,
    schoolUserProfile: state.schoolUser.schoolUserProfile,
  }));

  console.log(dashboardData);

  const aboutSchoolData = {
    locationData: [
      {
        title: schoolUserProfile?.school?.address?.address_line1,
        icon: <LocationOnIcon fontSize="small" />,
      },
      {
        title: `${schoolUserProfile?.school?.address?.address_line1},${schoolUserProfile?.school?.address?.pincode}`,
        icon: <EmailRoundedIcon fontSize="small" />,
      },
      {
        title: `${schoolUserProfile?.school?.address?.district},${schoolUserProfile?.school?.address?.state}`,
        icon: <LocalPhoneRoundedIcon fontSize="small" />,
      },
    ],
    contactData: [
      {
        title: schoolUserProfile?.school?.email,
        icon: <EmailRoundedIcon fontSize="small" />,
      },
      {
        title: schoolUserProfile?.school?.phone,
        icon: <LocalPhoneRoundedIcon fontSize="small" />,
      },
    ],
  };

  const classAndDivisionData = [
    {
      title: 'Total Classes in school',
      count: dashboardData?.totalSchoolClassesCount,
      img: classIcon,
    },
    {
      title: 'Total Divisions in school',
      count: dashboardData?.totalSchoolDivisionsCount,
      img: divisionIcon,
    },
  ];

  const list = [
    {
      type: 'onGoing',
      title: `${dashboardData?.totalOnGoingSchoolCoursesCount} Classes not completed course yet!`,
    },
    {
      type: 'completed',
      title: `${dashboardData?.totalCompletedSchoolCoursesCount} Classes  completed course succesfully!`,
    },
    {
      type: 'exam',
      title: `2 Exams pending`,
    },
    {
      type: 'test',
      title: `Do it right now bruh`,
    },
    {
      type: 'new',
      title: `Do it right now bruh`,
    },
  ];

  return (
    <Grid container spacing={SPACING} disableEqualOverflow>
      <Grid xs={6}>
        <Stack direction={{ xs: 'column', md: 'row' }} sx={{ mb: 2, display: 'flex', gap: '1rem' }}>
          <SchoolDashboardCard post={schoolUserProfile} />
        </Stack>
        <AboutSchool title="About School" data={aboutSchoolData} />
      </Grid>

      <Grid md={6} xs={6}>
        <CourseStatistics
          title="Course Statistics"
          chart={{
            series: [
              { label: 'Ongoing', value: dashboardData?.totalOnGoingSchoolCoursesCount },
              { label: 'Completed', value: dashboardData?.totalCompletedSchoolCoursesCount },
            ],
          }}
          // sx={{ height: '380px' }}
        />
        {/* <AboutSchool title="About School" data={aboutSchoolData} /> */}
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
      {classAndDivisionData?.map((item) => (
        <Grid md={6} xs={6}>
          <ClassAndDivision title={item?.title} total={item?.count} icon={item?.img} />
          {/* <ClassAndDivision title="About School" data={aboutSchoolData} /> */}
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
      ))}
      <Grid item md={8} xs={12}>
        <CourseProgressionChart
          selectedYear={selectedYear}
          // handleYearChange={handleYearChange}
          title="Course Progression Graph"
          subheader="By Classes"
          chart={{
            categories: [
              'Class 1',
              'Class 2',
              'Class 3',
              'Class 4',
              'Class 5',
              'Class 6',
              'Class 7',
              'Class 8',
              'Class 9',
              'Class 10',
              'Class 11',
              'Class 12',
            ],
            series: [
              {
                year: selectedYear,
                data: [
                  {
                    name: 'Percentage of Course Progression',
                    data: [10, 20, 10, 4, 10, 20, 1, 4, 9, 8],
                  },
                  // {
                  //   name: 'Total Earnings',
                  //   data: [1, 2, 1, 4, 10, 20, 2, 4.3, 7],
                  // },
                ],
              },
            ],
          }}
        />
      </Grid>
      <Grid item md={4} xs={4}>
        <AlertCenter title="Alert Center" list={list} />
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
