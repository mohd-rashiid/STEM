import PropType from 'prop-types';
import { useParams, useNavigate, useLocation } from 'react-router'; // Import useNavigate
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Grid,
  Paper,
  Stack,
  Button,
  CardMedia,
  Container,
  Typography,
  LinearProgress,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import useResponsive from 'src/hooks/useResponsive';
import { useGetToken, useSetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import exclusiveImage from 'src/assets/other/Exclusive_badge.png';
import { getCheckCourseEnroll, getAcademyCourseContents } from 'src/server/api/content';
import { getAllPreviewContents, getPublicCourseDetailsTitle } from 'src/server/api/courses';

import Image from 'src/components/image';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import RightCard from 'src/sections/lms/courses/rightCard';
import ContentList from 'src/sections/lms/courses/contentList';
import MainSection from 'src/sections/lms/courses/MainSection';
import CourseOverView from 'src/sections/lms/courses/courseOverView';
import FreeCourseRightCard from 'src/sections/lms/courses/freeCourseRightcard';

export default function AcademyCourseSingleView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const navigate = useNavigate(); // Initialize useNavigate
  const isWeb = useResponsive('up', 'sm');
  const { token } = useGetToken(TOKEN_PREFIX);
  const path = useLocation();
  const query = path.search;

  const refId = query.split('?ref_id=')[1]?.split('&')[0];

  useEffect(() => {
    if (refId) {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useSetEncryptLocalData('encryptedRefId', refId);
    }
  }, [refId]);

  const {
    loading,
    courseDetails,
    courseLoading,
    error,
    previewContents,
    academyContents,
    enrollCheck,
  } = useSelector((state) => ({
    courseDetails: state.Course.publicCourseDetails,
    error: state.Course.error,
    academyContents: state.content.academyContents,
    loading: state.content.loading,
    courseLoading: state.Course.loading,
    previewContents: state.Course.previewContents,
    enrollCheck: state.content.enrollCheck,
  }));

  const isEnrolled = enrollCheck?.is_enrolled;
  const courseTitle = params?.title?.replace(/-/g, ' ');

  const [pageContent, setPageContent] = useState(1);
  const totalContent = academyContents?.total;
  const totalClassCount = Math.ceil(totalContent / 10);
  const discountPrice =
    courseDetails?.price && courseDetails?.offer_price
      ? courseDetails.price - courseDetails.offer_price
      : null;

  useEffect(() => {
    const credentials = {
      title: courseTitle,
      dispatch,
    };
    dispatch(getPublicCourseDetailsTitle(credentials));
  }, [dispatch, courseTitle]);

  useEffect(() => {
    if (courseDetails?._id && token) {
      const credentials = {
        courseId: courseDetails?._id,
        dispatch,
      };
      dispatch(getCheckCourseEnroll(credentials));
    }
  }, [courseDetails?._id, dispatch, params.id, token]);

  useEffect(() => {
    if (courseDetails?._id) {
      const credentials = {
        page: pageContent,
        search: '',
        limit: 10,
        courseId: courseDetails?._id,
        dispatch,
      };
      dispatch(getAcademyCourseContents(credentials));
    }
  }, [courseDetails?._id, dispatch, pageContent]);

  useEffect(() => {
    if (courseDetails?._id) {
      const credentials = {
        courseId: courseDetails?._id,
        dispatch,
      };
      dispatch(getAllPreviewContents(credentials));
    }
  }, [dispatch, courseDetails?._id, token]);

  if (error?.message === 'course not fount') {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" sx={{ mb: 2 }}>
          Course Not Found
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          The course you are looking for does not exist or has been removed.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate(paths.public.academy_landing)} // Navigate to home
          sx={{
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
          Go to Home
        </Button>
      </Box>
    );
  }

  return (
    <>
      {loading ? (
        <Stack sx={{ minHeight: '100vh', padding: 2 }}>
          <DashboardLoading />
        </Stack>
      ) : (
        <Box sx={{ mb: 10, mt: { xs: 5, sm: 3, md: 2, lg: 1 } }}>
          {loading && courseLoading && <LinearProgress color="warning" />}
          {isWeb ? (
            <Grid container sx={{ position: 'relative' }}>
              {/* Full-width blue box */}

              <Grid item xs={12}>
                <MainSection courseDetails={courseDetails} />
              </Grid>
              {/* Course content - Left Section */}
              <Container maxWidth="xl" component="main">
                <Grid item xs={12} sm={4} lg={8} md={5} sx={{ pl: 9 }}>
                  <Box mt={2}>
                    <CourseOverView
                      highlights={courseDetails?.highlights}
                      learningOutcomes={courseDetails?.learning_outcomes}
                    />
                    <ContentList
                      isEnrolled={isEnrolled}
                      isStudent
                      sessionData={academyContents}
                      courseDetails={courseDetails}
                      previewContents={previewContents}
                      page={pageContent}
                      setPage={setPageContent}
                      total={totalClassCount}
                    />
                  </Box>
                </Grid>

                {/* Sidebar - Right Section */}
                <Grid item xs={12} sm={4}>
                  {courseDetails?.course_type === 'FREE' ? (
                    <FreeCourseRightCard
                      academyContents={academyContents}
                      courseDetails={courseDetails}
                      previewContents={previewContents}
                    />
                  ) : (
                    <RightCard
                      isEnrolled={isEnrolled}
                      academyContents={academyContents}
                      courseDetails={courseDetails}
                      discountPrice={discountPrice}
                      previewContents={previewContents}
                    />
                  )}
                </Grid>
              </Container>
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

                {/* Ensure proper spacing from the button */}
                <Box mt={4}>
                  <CourseOverView
                    highlights={courseDetails?.highlights}
                    learningOutcomes={courseDetails?.learning_outcomes}
                  />
                  <ContentList
                    isEnrolled={isEnrolled}
                    isStudent
                    sessionData={academyContents}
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
                        src={exclusiveImage}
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
        </Box>
      )}
    </>
  );
}

AcademyCourseSingleView.propTypes = {
  minimal: PropType.bool,
};
