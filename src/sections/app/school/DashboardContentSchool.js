import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useDispatch, useSelector } from 'react-redux';

import { Stack } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import LocalPhoneRoundedIcon from '@mui/icons-material/LocalPhoneRounded';

import classIcon from 'src/assets/labModel/stack.png';
import divisionIcon from 'src/assets/labModel/stack1.png';
import { getProgressionGraphData } from 'src/server/api/dashboard';

import AboutSchool from './about-school';
import AlertCenter from './alert-center';
import ClassAndDivision from './class-division';
import CourseStatistics from './courseStatistics';
import SchoolDashboardCard from './school-dashboard-card';
import CourseProgressionChart from './courseProgressionChart';

const SPACING = 2;

export default function OverviewBookingView({ setSelectedYear, selectedYear }) {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const { dashboardData, schoolUserProfile, progressionData } = useSelector((state) => ({
    dashboardData: state.dashboard.dashboardData,
    schoolUserProfile: state.schoolUser.schoolUserProfile,
    progressionData: state.dashboard.progressionData,
  }));

  const aboutSchoolData = {
    locationData: [
      {
        title: schoolUserProfile?.school?.address?.address_line1 ?? '',
        icon: <LocationOnIcon fontSize="small" />,
      },
      {
        title: `${schoolUserProfile?.school?.address?.address_line1 ?? ''},${
          schoolUserProfile?.school?.address?.pincode ?? ''
        }`,
        icon: <EmailRoundedIcon fontSize="small" />,
      },
      {
        title: `${schoolUserProfile?.school?.address?.district?.name},${schoolUserProfile?.school?.address?.state?.name}`,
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
      count: dashboardData?.totalSchoolClassesCount ?? 0,
      img: classIcon,
    },
    {
      title: 'Total Divisions in school',
      count: dashboardData?.totalSchoolDivisionsCount ?? 0,
      img: divisionIcon,
    },
  ];

  const list = [
    {
      type: 'onGoing',
      title: `${dashboardData?.totalOnGoingSchoolCoursesCount ?? 0} ${
        dashboardData?.totalOnGoingSchoolCoursesCount === 1 ? 'Class' : 'Classes'
      } not completed course yet!`,
    },
    {
      type: 'completed',
      title: `${dashboardData?.totalCompletedSchoolCoursesCount ?? 0} ${
        dashboardData?.totalCompletedSchoolCoursesCount === 1 ? 'Class' : 'Classes'
      } completed course succesfully!`,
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

  useEffect(() => {
    dispatch(getProgressionGraphData({ enqueueSnackbar }));
  }, [dispatch, enqueueSnackbar]);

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
              { label: 'Ongoing', value: dashboardData?.totalOnGoingSchoolCoursesCount ?? 0 },
              { label: 'Completed', value: dashboardData?.totalCompletedSchoolCoursesCount ?? 0 },
            ],
          }}
          // sx={{ height: '380px' }}
        />
      </Grid>
      {classAndDivisionData?.map((item) => (
        <Grid md={6} xs={6}>
          <ClassAndDivision title={item?.title} total={item?.count} icon={item?.img} />
        </Grid>
      ))}
      <Grid item md={8} xs={12}>
        <CourseProgressionChart
          // selectedYear={selectedYear}
          // handleYearChange={handleYearChange}
          title="Course Progression Graph"
          subheader="By Classes"
          chart={{
            categories: progressionData?.map((item) => item?.title),
            series: [
              {
                // year: selectedYear,
                data: [
                  {
                    name: 'Percentage of Course Progression',
                    data: progressionData?.map((item) => item?.percentage),
                  },
                  // {
                  //   name: 'Total Earnings',
                  //   data: progressionData?.map((item) => item?.percentage),
                  // },
                ],
              },
            ],
          }}
          sx={{ minHeight: '450px' }}
        />
      </Grid>
      <Grid item md={4} xs={4}>
        <AlertCenter title="Alert Center" list={list} sx={{ minHeight: '450px' }} />
      </Grid>
    </Grid>
  );
}

OverviewBookingView.propTypes = {
  setSelectedYear: PropTypes.any,
  selectedYear: PropTypes.any,
};
