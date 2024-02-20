import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import { Box, Card, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getCourseDetails } from 'src/server/api/courses';

import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import ContentList from './Content-list';

export default function CourseSingleView() {
  const settings = useSettingsContext();
  const params = useParams();
  const dispatch = useDispatch();
  const { CourseDetails } = useSelector((state) => ({
    loading: state.Course.loading,
    CourseDetails: state.Course.courseDetails,
  }));
  console.log(params.id);
  console.log(CourseDetails);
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
        links={[
          {
            name: 'Course',
            href: paths.dashboard.course,
          },

          {
            name: 'Course Details',
          },
        ]}
        action=""
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />
      <Stack>
        <Card sx={{ marginBottom: '1rem', padding: '1rem' }}>
          <Box display='flex' alignItems="start" justifyContent='space-between'>

            <Typography variant='subtitle1' fontWeight={700}>
              {CourseDetails?.title}
              <Typography variant='body2' fontWeight={400} py={2} pr={4}>
                {CourseDetails?.description}
              </Typography>
            </Typography>

            <Stack sx={{ width: 200 }}>
              <Typography variant='caption' fontWeight={400} mb={1} pr={4}>
                class :  {CourseDetails?.class?.title}
              </Typography>
              <Typography variant='caption' fontWeight={400} pr={4}>
                Lab Model :  {CourseDetails?.lab_model?.title}
              </Typography>
            </Stack>

            <Box sx={{ p: 2 }}>
              {CourseDetails?.images &&
                Array.isArray(CourseDetails.images) &&
                CourseDetails.images.map((image, index) => (
                  <img
                    key={index}
                    src={image.url}
                    alt={`figure ${index + 1}`}
                    style={{ objectFit: 'cover', height: '200px', margin: '5px', borderRadius: "10px" }}
                  />
                ))}
            </Box>
          </Box>
        </Card>
        <ContentList />
      </Stack>
    </Container>
  );
}
