import PropType from 'prop-types';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Grid, Paper, Stack, Button, Container, CardMedia, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import useResponsive from 'src/hooks/useResponsive';

import { getAllStudentExams } from 'src/server/api/exam';
import { getPublicCourseDetails } from 'src/server/api/courses';
import exclusiveimage from 'src/assets/other/Exclusive_badge.png';
import { getAcademyContentsByCourse } from 'src/server/api/content';

import Image from 'src/components/image';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import ContentList from 'src/sections/lms/courses/contentList';
import CourseOverView from 'src/sections/lms/courses/courseOverView';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function AcademyCourseSingleView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const isWeb = useResponsive('up', 'sm');

  const { contents, loading, courseDetails, studentExams } = useSelector((state) => ({
    courseDetails: state.Course.publicCourseDetails,
    contents: state.content.contents,
    loading: state.content.loading,
    studentExams: state.exam.studentExams,
  }));

  console.log('course exams', studentExams);

  const [pageContent, setPageContent] = useState(1);
  const totalContent = contents?.total;
  const totalClassCount = Math.ceil(totalContent / 10);
  const discountPrice =
    courseDetails?.price && courseDetails?.offer_price
      ? courseDetails.price - courseDetails.offer_price
      : null;

  useEffect(() => {
    const credentials = {
      page: pageContent,
      search: '',
      limit: 10,
      courseId: params?.id,
      dispatch,
    };
    dispatch(getAcademyContentsByCourse(credentials));
  }, [dispatch, pageContent, params?.id]);

  useEffect(() => {
    const credentials = {
      courseId: params?.id,
      dispatch,
    };
    dispatch(getPublicCourseDetails(credentials));
  }, [dispatch, params?.id]);

  useEffect(() => {
    const credentials = {
      courseId: params?.id,
      dispatch,
    };
    dispatch(getAllStudentExams(credentials));
  }, [dispatch, params?.id]);

  return (
    <>
      {loading ? (
        <DashboardLoading />
      ) : (
        <Container sx={{ mb: 10, mt: { xs: 5, sm: 3, md: 2, lg: 1 } }}>
          {isWeb ? (
            <Grid container spacing={3} mt="14px" alignItems="flex-start">
              <Grid item xs={12} sm={8}>
                <Typography fontSize={24} fontWeight={700}>
                  {courseDetails?.title}
                </Typography>
                <Typography
                  fontSize={15}
                  fontWeight={400}
                  color="#637381"
                  pt="8px"
                  textAlign="justify"
                >
                  {courseDetails?.description}
                </Typography>
                <Button
                  variant="contained"
                  href={paths.public.course_checkout(courseDetails?._id)}
                  sx={{
                    mt: 3,
                    backgroundColor: '#1B3A61',
                    color: 'white',
                    borderRadius: '5px',
                    textTransform: 'none',
                    padding: '6px 16px',
                    fontWeight: 'bold',
                    '&:hover': {
                      backgroundColor: '#1A3360',
                    },
                  }}
                >
                  Enroll now
                </Button>
                {/* Ensure proper spacing from the button */}
                <Box mt={4}>
                  <CourseOverView
                    highlights={courseDetails?.highlights}
                    learningOutcomes={courseDetails?.learning_outcomes}
                  />
                  <ContentList
                    isStudent
                    sessionData={contents}
                    schoolCourseData={courseDetails}
                    page={pageContent}
                    setPage={setPageContent}
                    total={totalClassCount}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={4}>
                <Paper elevation={2} sx={{ p: 2 }}>
                  <Stack sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      image={
                        (courseDetails &&
                          courseDetails?.images?.length > 0 &&
                          courseDetails?.images[0]?.url) ||
                        '/assets/images/lms/academy_bg.png'
                      }
                      sx={{
                        height: { xs: '180px', sm: '220px', md: '230px' },
                        width: '100%',
                        objectFit: 'cover',
                      }}
                    />

                    {courseDetails?.is_exclusive && (
                      <Image
                        alt="exclusive badge"
                        src={exclusiveimage}
                        sx={{
                          width: '80px',
                          mt: -5,
                          alignSelf: 'flex-end',
                        }}
                      />
                    )}
                  </Stack>

                  <Box mt={2}>
                    <Stack spacing={2}>
                      {/* Duration */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Duration
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                          {courseDetails?.duration}
                        </Typography>
                      </Stack>

                      {/* Topics Covered */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Topics Covered
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {courseDetails?.topicsCovered}
                        </Typography>
                      </Stack>

                      {/* Grade */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Grade
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {courseDetails?.grade}
                        </Typography>
                      </Stack>

                      {/* Language */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Language
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {courseDetails?.video_language}
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack spacing={2}>
                      <Box
                        sx={{
                          backgroundColor: '#f5f5f5',
                          borderRadius: '8px',
                          padding: '16px',
                          mt: 2,
                        }}
                      >
                        <Typography fontWeight={600} sx={{ mb: 1 }}>
                          Projects
                        </Typography>

                        {courseDetails?.projects?.map((project, index) => (
                          <Typography key={index} sx={{ color: '#616161', fontSize: '14px' }}>
                            • {project}
                          </Typography>
                        ))}
                      </Box>
                    </Stack>

                    <Button
                        variant="contained"
                        href={paths.public.course_checkout(courseDetails?._id)}
                        sx={{
                          mt: 1,
                          backgroundColor: '#1B3A61',
                          color: 'white',
                          borderRadius: '5px',
                          textTransform: 'none',
                          padding: '6px 16px',
                          width:'100%',
                          fontWeight: 'bold',
                          '&:hover': {
                            backgroundColor: '#1A3360',
                          },
                        }}
                      >
                        Enroll now
                      </Button>
                    <Stack spacing={2}>
                      <Box
                        sx={{
                          backgroundColor: '#EBF1FA',
                          borderRadius: '8px',
                          padding: '16px',
                          mt: 2,
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={500}>
                            {courseDetails?.title}
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            {courseDetails?.price}
                          </Typography>
                        </Stack>

                        {/* Topics Covered */}
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            Marker Kit
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            0
                          </Typography>
                        </Stack>

                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            Discount
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            {discountPrice}
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            Total
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            {courseDetails?.offer_price}
                          </Typography>
                        </Stack>
                      </Box>
                     

                      <Stack spacing={2}>
                        <Box
                          sx={{
                            backgroundColor: '#f5f5f5',
                            borderRadius: '8px',
                            padding: '16px',
                            mt: 2,
                          }}
                        >
                          <Stack>
                            <Typography variant="body2" fontWeight={500}>
                              Doubt clearance/Support Class
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ mt: 2, color: 'gray' }}
                              fontWeight={500}
                            >
                              Get instant, personalized doubt clearing and in-depth topic insights
                              by directly interacting with our trainer. sessions, then affordable
                              paid classes for further inquiry
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                    </Stack>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          ) : (
            <Box mt="14px">
              <Box mt={2}>
                <Typography fontSize={24} fontWeight={700}>
                  {courseDetails?.title}
                </Typography>

                <Typography
                  fontSize={15}
                  fontWeight={400}
                  color="#637381"
                  pt="8px"
                  textAlign="justify"
                >
                  {courseDetails?.description}
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    mt: 3,
                    backgroundColor: '#1B3A61',
                    color: 'white',
                    borderRadius: '5px',
                    textTransform: 'none',
                    padding: '6px 16px',
                    fontWeight: 'bold',
                    '&:hover': {
                      backgroundColor: '#1A3360',
                    },
                  }}
                >
                  Enroll now
                </Button>
                {/* Ensure proper spacing from the button */}
                <Box mt={4}>
                  <CourseOverView
                    highlights={courseDetails?.highlights}
                    learningOutcomes={courseDetails?.learning_outcomes}
                  />
                  <ContentList
                    isStudent
                    sessionData={contents}
                    schoolCourseData={courseDetails}
                    page={pageContent}
                    setPage={setPageContent}
                    total={totalClassCount}
                  />
                </Box>
              </Box>
              <Grid item xs={12} sm={4}>
                <Paper elevation={2} sx={{ p: 2 }}>
                  <Stack sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      image={
                        (courseDetails &&
                          courseDetails?.images?.length > 0 &&
                          courseDetails?.images[0]?.url) ||
                        '/assets/images/lms/academy_bg.png'
                      }
                      sx={{
                        height: { xs: '180px', sm: '220px', md: '230px' },
                        width: '100%',
                        objectFit: 'cover',
                      }}
                    />

                    {courseDetails?.is_exclusive && (
                      <Image
                        alt="exclusive badge"
                        src={exclusiveimage}
                        sx={{
                          width: '80px',
                          mt: -5,
                          alignSelf: 'flex-end',
                        }}
                      />
                    )}
                  </Stack>
                  <Box mt={2}>
                    <Stack spacing={2}>
                      {/* Duration */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Duration
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                          {courseDetails?.duration}
                        </Typography>
                      </Stack>

                      {/* Topics Covered */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Topics Covered
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {courseDetails?.topicsCovered}
                        </Typography>
                      </Stack>

                      {/* Grade */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Grade
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {courseDetails?.grade}
                        </Typography>
                      </Stack>

                      {/* Language */}
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" fontWeight={600}>
                          Language
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {courseDetails?.video_language}
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack spacing={2}>
                      <Box
                        sx={{
                          backgroundColor: '#f5f5f5',
                          borderRadius: '8px',
                          padding: '16px',
                          mt: 2,
                        }}
                      >
                        <Typography fontWeight={600} sx={{ mb: 1 }}>
                          Projects
                        </Typography>

                        {courseDetails?.projects?.map((project, index) => (
                          <Typography key={index} sx={{ color: '#616161', fontSize: '14px' }}>
                            • {project}
                          </Typography>
                        ))}
                      </Box>
                    </Stack>

                    <Stack spacing={2}>
                      <Box
                        sx={{
                          backgroundColor: '#EBF1FA',
                          borderRadius: '8px',
                          padding: '16px',
                          mt: 2,
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={500}>
                            {courseDetails?.title}
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            {courseDetails?.price}
                          </Typography>
                        </Stack>

                        {/* Topics Covered */}
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            Marker Kit
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            0
                          </Typography>
                        </Stack>

                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            Discount
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            {discountPrice}
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            Total
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                            {courseDetails?.offer_price}
                          </Typography>
                        </Stack>
                      </Box>
                      <Button
                        variant="contained"
                        href={paths.public.course_checkout(courseDetails?._id)}
                        sx={{
                          mt: 1,
                          backgroundColor: '#1B3A61',
                          color: 'white',
                          borderRadius: '5px',
                          textTransform: 'none',
                          padding: '6px 16px',
                          fontWeight: 'bold',
                          '&:hover': {
                            backgroundColor: '#1A3360',
                          },
                        }}
                      >
                        Enroll now
                      </Button>

                      <Stack spacing={2}>
                        <Box
                          sx={{
                            backgroundColor: '#f5f5f5',
                            borderRadius: '8px',
                            padding: '16px',
                            mt: 2,
                          }}
                        >
                          <Stack>
                            <Typography variant="body2" fontWeight={600}>
                              Doubt clearance/Support Class
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ mt: 2, color: 'gray' }}
                              fontWeight={500}
                            >
                              Get instant, personalized doubt clearing and in-depth topic insights
                              by directly interacting with our trainer. sessions, then affordable
                              paid classes for further inquiry
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                    </Stack>
                  </Box>
                </Paper>
              </Grid>
            </Box>
          )}
        </Container>
      )}
    </>
  );
}

AcademyCourseSingleView.propTypes = {
  minimal: PropType.bool,
};
