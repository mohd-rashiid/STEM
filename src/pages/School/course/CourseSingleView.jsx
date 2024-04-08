import PropType from 'prop-types';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Container, CardMedia, Typography } from '@mui/material';

import useResponsive from 'src/hooks/useResponsive';

import { getAllContents } from 'src/server/api/content';
import { getSchoolCourseDetails } from 'src/server/api/schoolCourse';

import Label from 'src/components/label';

import SessionsList from 'src/sections/schoolCourse/sessionsList';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function CourseSingleView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const isWeb = useResponsive('up', 'sm');

  const { schoolCourseDetails, contents } = useSelector((state) => ({
    schoolCourseDetails: state.schoolCourse.schoolCourseDetails,
    contents: state.content.contents,
  }));

  const [pageContent, setPageContent] = useState(1);
  const totalContent = contents?.total;
  const totalClassCount = Math.ceil(totalContent / 10);

  useEffect(() => {
    if (schoolCourseDetails && schoolCourseDetails?.course?._id) {
      const credentials = {
        page: pageContent,
        search: '',
        limit: 10,
        courseId: schoolCourseDetails?.course?._id,
        dispatch,
      };
      dispatch(getAllContents(credentials));
    }
  }, [dispatch, pageContent, schoolCourseDetails]);

  useEffect(() => {
    const credentials = {
      schoolCourseId: params?.id,
      dispatch,
    };
    dispatch(getSchoolCourseDetails(credentials));
  }, [dispatch, params?.id]);

  return (
    <>
      {/* <Container maxWidth={settings.themeStretch ? false : 'lg'}> */}
      <Container maxWidth="xl">
        {/* {!minimal && (
          <CustomBreadcrumbs
            heading="Course Details"
            links={[
              {
                name: 'Dashboard',
                href: paths.dashboard.root,
              },

              {
                name: 'Courses',
                href: paths.dashboard.course,
              },
              {
                name: 'Course View',
              },
            ]}
            action=""
            sx={{
              mb: { xs: 3, md: 5 },
            }}
          />
        )} */}
        {isWeb ? (
          <Box display="flex" justifyContent="space-between" mt="14px">
            <Box>
              <Typography fontSize={24} fontWeight={700}>
                {schoolCourseDetails?.title}
              </Typography>
              <Label variant="soft" color="success">
                {schoolCourseDetails?.completion_percentage}% Completed
              </Label>
              <Typography fontSize={16} fontWeight={500} color="#5119B7" pt="8px">
                {contents?.total} Sessions{' '}
              </Typography>
              <Typography fontSize={15} fontWeight={400} color="#637381" pt="8px" width="95%">
                {schoolCourseDetails?.description}
              </Typography>
            </Box>
            {schoolCourseDetails &&
              schoolCourseDetails?.course &&
              schoolCourseDetails?.course?.images &&
              schoolCourseDetails?.course?.images[0] && (
                <CardMedia
                  component="img"
                  src={schoolCourseDetails?.course?.images[0]?.url}
                  sx={{ height: '180px', width: '200px', borderRadius: '8px' }}
                />
              )}
          </Box>
        ) : (
          <Box mt="14px">
            <Box>
              {schoolCourseDetails &&
                schoolCourseDetails?.course &&
                schoolCourseDetails?.course?.images &&
                schoolCourseDetails?.course?.images[0] && (
                  <CardMedia
                    component="img"
                    src={schoolCourseDetails?.course?.images[0]?.url}
                    sx={{ height: '220px', width: '100%', borderRadius: '8px' }}
                  />
                )}
            </Box>
            <Box mt={2}>
              <Typography fontSize={24} fontWeight={700}>
                {schoolCourseDetails?.title}
              </Typography>
              <Label variant="soft" color="success">
                {schoolCourseDetails?.completion_percentage}% Completed
              </Label>
              <Typography fontSize={16} fontWeight={500} color="#5119B7" pt="8px">
                {contents?.total} Sessions{' '}
              </Typography>
              <Typography fontSize={15} fontWeight={400} color="#637381" pt="8px" width="95%">
                {schoolCourseDetails?.description}
              </Typography>
            </Box>
          </Box>
        )}
        <SessionsList
          sessionData={contents}
          schoolCourseData={schoolCourseDetails}
          page={pageContent}
          setPage={setPageContent}
          total={totalClassCount}
        />
      </Container>
    </>
  );
}

CourseSingleView.propTypes = {
  minimal: PropType.bool,
};
