import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import { Box, Card, Grid, Stack, Divider, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getCourseDetails } from 'src/server/api/courses';

import Label from 'src/components/label';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import { CollapsibleTable } from './collabsive-table';

export default function CourseSingleView() {
  const settings = useSettingsContext();
  const params = useParams();
  const dispatch = useDispatch();
  const { CourseDetails } = useSelector((state) => ({
    loading: state.Course.loading,
    CourseDetails: state.Course.courseDetails,
  }));

  useEffect(() => {
    const credentials = {
      CourseId: params.id,
      dispatch,
    };
    dispatch(getCourseDetails(credentials));
  }, [dispatch, params.id]);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <CustomBreadcrumbs
        heading="Course"
        links={[{ name: 'Course', href: paths.dashboard.course }, { name: 'Course Details' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <Grid container spacing={3}>
        {/* Left Side Card */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 3, height: '100%' }}>
            <Typography sx={{ fontSize: '20px' }} gutterBottom>
              {CourseDetails?.title}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '14px', lineHeight: '150%' }} mb={3}>
              {CourseDetails?.description}
            </Typography>
            <Divider sx={{ my: 2 }} />

            {/* Grades and Categories List */}

            <Box>
              {/* Grades Section */}
              <Stack direction="row" alignItems="center" spacing={6.5}>
                <Typography
                  variant="subtitle1"
                  sx={{ color: '#637381', fontSize: '12px' }}
                  fontWeight={600}
                >
                  Grades:
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {CourseDetails?.grades?.length > 0 ? (
                    CourseDetails.grades.map((grade, index) => <Label>{grade.title}</Label>)
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No grades available
                    </Typography>
                  )}
                </Stack>
              </Stack>

              {/* Categories Section */}
              <Stack direction="row" alignItems="center" spacing={4} mt={2}>
                <Typography
                  variant="subtitle1"
                  sx={{ color: '#637381', fontSize: '12px' }}
                  fontWeight={600}
                >
                  Categories:
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {CourseDetails?.categories?.length > 0 ? (
                    CourseDetails.categories.map((category, index) => (
                      <Label>{category.title}</Label>
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No categories available
                    </Typography>
                  )}
                </Stack>
              </Stack>
            </Box>
          </Card>
        </Grid>

        {/* Right Side Card */}
        <Grid item xs={12} md={4}>
          {/* Course Type Card */}
          <Card sx={{ p: 2, height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" spacing={3} mt={1}>
              <Typography
                variant="subtitle1"
                sx={{ fontSize: '12px', color: '#637381' }}
                fontWeight={600}
                mb={1}
              >
                Course Type :
              </Typography>
              <Label color={CourseDetails?.is_academy_course ? 'info' : 'warning'}>
                {CourseDetails?.is_academy_course ? 'Academy' : 'Lab Model'}
              </Label>
            </Stack>
            {!CourseDetails?.is_academy_course && (
              <Stack direction="row" justifyContent="space-between" spacing={3} mt={2}>
                <Typography variant="subtitle1" sx={{ fontSize: '12px', color: '#637381' }} mb={1}>
                  Lab Model :
                </Typography>
                <Typography sx={{ fontWeight: 400, fontSize: '12px', color: '#637381' }}>
                  {CourseDetails?.lab_model?.title}
                </Typography>
              </Stack>
            )}
            {CourseDetails?.is_academy_course && (
              <>
                <Stack direction="row" justifyContent="space-between" spacing={3} mt={2}>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontSize: '12px', color: '#637381' }}
                    mb={1}
                  >
                    Payment Type :
                  </Typography>
                  <Label color="success">
                    {CourseDetails?.course_type
                      ? CourseDetails.course_type.charAt(0).toUpperCase() +
                        CourseDetails.course_type.slice(1).toLowerCase()
                      : ''}
                  </Label>{' '}
                </Stack>
                <Stack direction="row" justifyContent="space-between" spacing={3} mt={2}>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontSize: '12px', color: '#637381' }}
                    mb={1}
                  >
                    Price :
                  </Typography>
                  {CourseDetails?.offer_price ? (
                    <Typography sx={{ fontWeight: 400, fontSize: '12px', color: '#637381' }}>
                      <del> ₹ {CourseDetails?.price}</del>&nbsp; ₹ {CourseDetails?.offer_price}
                    </Typography>
                  ) : (
                    <Typography sx={{ fontWeight: 400, fontSize: '12px', color: '#637381' }}>
                      ₹ {CourseDetails?.price}
                    </Typography>
                  )}
                </Stack>
              </>
            )}
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 3 }}>
        <CollapsibleTable CourseDetails={CourseDetails}  />
      </Box>
    </Container>
  );
}
