import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
// @mui
import { Card, Grid, Stack, Button, Container } from '@mui/material';

import { useMockedUser } from 'src/hooks/use-mocked-user';

import { _userAbout } from 'src/_mock';
import { bgGradient } from 'src/theme/css';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getSchoolDetails } from 'src/server/api/school';
// import { getAllSchool } from 'src/server/api/school';
import {
  SeoIllustration,
  BookingIllustration,
  CheckInIllustration,
  CheckoutIllustration,
} from 'src/assets/illustrations';

// components

// Import an example MUI icon

import { getAllSchoolClass } from 'src/server/api/schoolClass';
import { getAllSchoolCourse } from 'src/server/api/schoolCourse';
import { getAllSchoolDivision } from 'src/server/api/schoolDivision';

// import { IconButton } from 'yet-another-react-lightbox';
import Scrollbar from 'src/components/scrollbar';

import AppWelcome from 'src/sections/app/admin/app-welcome';
import InvoiceAnalytic from 'src/sections/invoice/invoice-analytic';
import ProfileCover from 'src/sections/user/profile-cover-modified';
import BookingWidgetSummary from 'src/sections/overview/booking/booking-widget-summary';

export default function SchoolDetailsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useMockedUser();

  const theme = useTheme();
  const { schoolCourseList, schoolDivisionList, schoolClassList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    schoolDetails: state.school.schoolDetails,
    error: state.partnerType.error,
    labModelList: state.labModel.labModel,
    partnersList: state.partner.partner,
    courseList: state.Course.courses,
    schoolCourseList: state.schoolCourse.schoolCourse,
    schoolClassList: state.schoolClass.schoolClass,
    schoolDivisionList: state.schoolDivision.schoolDivision,

    classList: state.class.classes,
  }));

  // console.log(schoolCourseList);
  // console.log(schoolClassList);
  // console.log(schoolDivisionList);
  const Id = location.state;

  useEffect(() => {
    const credentials = {
      schoolId: Id,
      dispatch,
    };
    dispatch(getSchoolDetails(credentials));
  }, [dispatch, Id]);
  const SPACING = 1;
  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllSchoolCourse(credentials));
  }, [dispatch]);
  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllSchoolClass(credentials));
  }, [dispatch]);
  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllSchoolDivision(credentials));
  }, [dispatch]);
  return (
    <>
      <MetaHelmet title="sale-item-update" />
      <Container>
        <Grid container spacing={3} sx={{ marginTop: '1rem' }}>
          <Grid xs={12} md={8}>
            <AppWelcome
              title="School Name"
              description="School Phone"
              address="address"
              details="other details"
              img={<SeoIllustration />}
              action={
                <Button variant="contained" color="primary">
                  Go Now
                </Button>
              }
            />
          </Grid>

          <Grid
            xs={12}
            md={4}
            sx={{ paddingLeft: '1rem', display: 'flex', flexDirection: 'column' }}
          >
            <Card
              sx={{
                mb: '1rem',
                height: 210,
              }}
            >
              <ProfileCover
                role={_userAbout.role}
                name={user?.displayName}
                avatarUrl={user?.photoURL}
                coverUrl={_userAbout.coverUrl}
              />
            </Card>
            <Card
              sx={{
                p: 3,
                mb: 0,
                height: 50,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Button
                sx={{
                  border: '1px solid lightblue',
                  padding: '1px 13px',
                  minHeight: '35px',
                  borderRadius: '15px',
                }}
              >
                Edit Profile
              </Button>
              <Button
                sx={{
                  border: '1px solid lightblue',
                  padding: '1px 13px',
                  minHeight: '35px',
                  borderRadius: '15px',
                  marginLeft: '5px',
                }}
              >
                View Profile
              </Button>
            </Card>
          </Grid>
        </Grid>
        <Grid container spacing={SPACING} marginTop="1rem" disableEqualOverflow>
          <Grid xs={12} md={4}>
            <BookingWidgetSummary
              title="Total Booking"
              total={714000}
              icon={<BookingIllustration />}
            />
          </Grid>

          <Grid xs={12} md={4} paddingX="1rem">
            <BookingWidgetSummary title="Sold" total={311000} icon={<CheckInIllustration />} />
          </Grid>

          <Grid xs={12} md={4}>
            <BookingWidgetSummary title="Canceled" total={124000} icon={<CheckoutIllustration />} />
          </Grid>
        </Grid>
        <Grid container sx={{ marginTop: '1rem' }}>
          <Grid xs={12} md={8}>
            <Typography variant="h4" sx={{ color: 'primary.darker' }}>
              Class (stepper)
            </Typography>
            <Stack sx={{ paddingRight: '1rem' }}>
              <Card
                sx={{
                  mb: { xs: 3, md: 5 },
                }}
              >
                <Scrollbar>
                  <Stack
                    direction="row"
                    divider={
                      <Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />
                    }
                    sx={{ py: 2 }}
                  >
                    <InvoiceAnalytic
                      title="Total"
                      total={50}
                      percent={100}
                      price={52}
                      icon="solar:bill-list-bold-duotone"
                      color={theme.palette.info.main}
                    />

                    <InvoiceAnalytic
                      title="Paid"
                      total={850}
                      // percent={getPercentByStatus('paid')}
                      price={85}
                      icon="solar:file-check-bold-duotone"
                      color={theme.palette.success.main}
                    />

                    <InvoiceAnalytic
                      title="Pending"
                      total={452}
                      // percent={getPercentByStatus('pending')}
                      price={63}
                      icon="solar:sort-by-time-bold-duotone"
                      color={theme.palette.warning.main}
                    />
                  </Stack>
                </Scrollbar>
              </Card>
            </Stack>

            <Typography variant="h4" sx={{ color: 'primary.darker' }}>
              Division
            </Typography>
            <Stack sx={{ paddingRight: '1rem' }}>
              <Card
                sx={{
                  mb: { xs: 3, md: 5 },
                }}
              >
                <Scrollbar>
                  <Stack
                    direction="row"
                    divider={
                      <Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />
                    }
                    sx={{ py: 2 }}
                  >
                    <InvoiceAnalytic
                      title="Total"
                      total={50}
                      percent={100}
                      price={52}
                      icon="solar:bill-list-bold-duotone"
                      color={theme.palette.info.main}
                    />

                    <InvoiceAnalytic
                      title="Paid"
                      total={850}
                      // percent={getPercentByStatus('paid')}
                      price={85}
                      icon="solar:file-check-bold-duotone"
                      color={theme.palette.success.main}
                    />

                    <InvoiceAnalytic
                      title="Pending"
                      total={452}
                      // percent={getPercentByStatus('pending')}
                      price={63}
                      icon="solar:sort-by-time-bold-duotone"
                      color={theme.palette.warning.main}
                    />
                  </Stack>
                </Scrollbar>
              </Card>
            </Stack>
          </Grid>
          <Grid xs={12} md={4}>
            <Stack
              alignItems="center"
              sx={{
                ...bgGradient({
                  direction: '135deg',
                  startColor: alpha(theme.palette.primary.light, 0.2),
                  endColor: alpha(theme.palette.primary.main, 0.2),
                }),
                p: 5,
                borderRadius: 2,
                backgroundColor: 'common.white',
                // eslint-disable-next-line no-undef
                // ...sx,
              }}
              // eslint-disable-next-line no-undef
              // {...other}
            >
              <Typography variant="h4" sx={{ color: 'primary.darker', textAlign: 'center' }}>
                School title
              </Typography>
              <Typography variant="caption" sx={{ color: 'primary.dark', textAlign: 'center' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut
              </Typography>
              <Typography
                variant="h4"
                sx={{ color: 'primary.darker', textAlign: 'center', marginTop: '.5rem' }}
              >
                School title
              </Typography>
              <Typography variant="caption" sx={{ color: 'primary.dark', textAlign: 'center' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut
              </Typography>
            </Stack>
            <Stack sx={{ marginTop: '1rem' }}>
              <Card sx={{ p: 3 }}>
                <Typography sx={{ color: 'black', fontSize: '14px', fontWeight: '700' }}>
                  LabModel
                </Typography>
                <Typography
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    minWidth: '150px',
                    color: 'black',
                    fontSize: '12px',
                    fontWeight: '400',
                    marginTop: '5px',
                  }}
                >
                  Order total
                  <Typography sx={{ color: 'black', fontSize: '12px', fontWeight: '400' }}>
                    523
                  </Typography>
                </Typography>
                <Typography
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    minWidth: '150px',
                    color: 'black',
                    fontSize: '12px',
                    fontWeight: '400',
                    marginTop: '5px',
                  }}
                >
                  Earning
                  <Typography sx={{ color: 'black', fontSize: '12px', fontWeight: '400' }}>
                    58456
                  </Typography>
                </Typography>
                <Typography
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    minWidth: '150px',
                    color: 'black',
                    fontSize: '12px',
                    fontWeight: '400',
                    marginTop: '5px',
                  }}
                >
                  Refunded
                  <Typography sx={{ color: 'black', fontSize: '12px', fontWeight: '400' }}>
                    2364
                  </Typography>
                </Typography>
              </Card>
            </Stack>
          </Grid>
        </Grid>
        <Grid container sx={{ marginTop: '1rem' }}>
          <Typography variant="h4" sx={{ color: 'primary.darker' }}>
            School Course
          </Typography>
          <Grid>
            <Typography variant="h4" sx={{ color: 'red', marginTop: '20px' }}>
              Carousal Here
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
