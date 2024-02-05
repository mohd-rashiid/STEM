import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import { Card, Stack, Typography } from '@mui/material';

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
    loading: state.enquiry.loading,
    CourseDetails: state.Course.courseDetails,
  }));
  console.log(params.id);
  console.log(CourseDetails);
  useEffect(() => {
    const credentials = {
      CourseId: params.id,
      // eslint-disable-next-line no-undef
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
          <Typography sx={{ fontSize: '25px', fontWeight: '700' }}>
            {CourseDetails?.title}
          </Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: '400' }}>
            {CourseDetails?.description}
          </Typography>
          <Stack sx={{ marginTop: '10px', display: 'flex', flexDirection: 'row' }}>
            {CourseDetails?.images &&
              Array.isArray(CourseDetails.images) &&
              CourseDetails.images.map((image, index) => (
                <img
                  key={index}
                  src={image.url}
                  alt={`figure ${index + 1}`}
                  style={{ width: '50px', height: '50px', objectFit: 'cover', margin: '5px' }}
                />
              ))}
          </Stack>
        </Card>
        <ContentList />
      </Stack>
    </Container>
  );
}
