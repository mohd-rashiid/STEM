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
  Divider,
  CardMedia,
  Container,
  Typography,
  LinearProgress,
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import useResponsive from 'src/hooks/useResponsive';
import { useGetToken, useSetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import PlayCircle from 'src/assets/other/play_circle.svg';
import { createStudentCourse } from 'src/server/api/student';
// import exclusiveImage from 'src/assets/other/Exclusive_badge.png';
import { getCheckCourseEnroll, getAcademyCourseContents } from 'src/server/api/content';
import { getAllPreviewContents, getPublicCourseDetailsTitle } from 'src/server/api/courses';

// import Image from 'src/components/image';
import Label from 'src/components/label';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import { useSettingsContext } from 'src/components/settings';
import RightCard from 'src/sections/lms/courses/rightCard';

// import ContentList from 'src/sections/lms/courses/contentList';
import MainSection from 'src/sections/lms/courses/MainSection';
import ContentList from 'src/sections/lms/courses/contentList';
import PreviewModal from 'src/sections/lms/courses/PreviewModal';
import EnrolledModal from 'src/sections/lms/courses/EnrolledModal';
import CourseOverView from 'src/sections/lms/courses/courseOverView';
import FreeCourseRightCard from 'src/sections/lms/courses/freeCourseRightcard';

export default function AcademyCourseSingleView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const navigate = useNavigate();
  const isWeb = useResponsive('up', 'sm');
  const { token } = useGetToken(TOKEN_PREFIX);
  const path = useLocation();
  const query = path.search;
  const router = useRouter();
  const settings = useSettingsContext();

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
    settingsDetails,
  } = useSelector((state) => ({
    courseDetails: state.Course.publicCourseDetails,
    error: state.Course.error,
    academyContents: state.content.academyContents,
    loading: state.content.loading,
    courseLoading: state.Course.loading,
    previewContents: state.Course.previewContents,
    enrollCheck: state.content.enrollCheck,
    settingsDetails: state.settings.settingsDetails?.settings,
  }));

  const isEnrolled = enrollCheck?.is_enrolled;
  const courseTitle = params?.title?.replace(/-/g, ' ');

  const [pageContent, setPageContent] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  const [enrolledModalOpen, setEnrolledModalOpen] = useState(false);

  const totalContent = academyContents?.total;
  const totalClassCount = Math.ceil(totalContent / 10);

  const isSiteWide = settingsDetails?.academy_course_discount?.is_site_wide_discount;

  const siteWideDiscountPercentage =
    settingsDetails?.academy_course_discount?.site_wide_discount_percentage || 0;

  // eslint-disable-next-line no-nested-ternary
  const discountPrice = isSiteWide
    ? courseDetails?.price
      ? (courseDetails.price * siteWideDiscountPercentage) / 100
      : null
    : courseDetails?.price && courseDetails?.offer_price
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

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentVideoUrl(null);
  };
  const CourseEnroll = () => {
    if (isEnrolled) {
      navigate(
        academyContents?.contents?.length > 0
          ? paths.public.course_content_view(courseDetails?._id)
          : paths.public.course_view(courseTitle)
      );
    } else {
      // eslint-disable-next-line no-unused-expressions
      token
        ? navigate(paths.public.course_checkout(courseDetails?._id))
        : navigate(paths.public.quick_register(courseDetails?._id));
    }
  };
  const freeCourseEnroll = () => {
    if (isEnrolled) {
      navigate(
        academyContents?.contents?.length > 0
          ? paths.public.course_content_view(courseDetails?._id)
          : paths.public.course_view(courseDetails?.title.replace(/\s+/g, '-'))
      );
    } else {
      const course = courseDetails?._id;
      const credentials = {
        state: { course },
        setEnrolledModalOpen,
        dispatch,
      };
      dispatch(createStudentCourse(credentials));
    }
  };
  const handleEnrolledModalOpen = () => {
    setEnrolledModalOpen(false);
    // if (courseDetails?._id && token) {
    const credentials = {
      courseId: courseDetails?._id,
      dispatch,
    };
    dispatch(getCheckCourseEnroll(credentials));
    // }
  };

  useEffect(() => {
    settings.onUpdate('themeLayout', settings.themeLayout === 'vertical');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // eslint-disable-next-line no-unsafe-optional-chaining
  // const lastElement = courseDetails?.topics_covered?.length - 1;
  // const lastTopicCovered = courseDetails?.topics_covered?.[lastElement];
  // const gradeTitles = courseDetails?.grades?.map((grade) => grade.title).join(',');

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
                <Grid item xs={12} sm={4} lg={8} md={5} sx={{ minHeight: '700px' }}>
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
                      settingsDetails={settingsDetails}
                    />
                  )}
                </Grid>
              </Container>
            </Grid>
          ) : (
            <Box mt="14px">
              <Box mt={2}>
                <Grid item xs={12}>
                  <MainSection courseDetails={courseDetails} />
                </Grid>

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
                    // schoolCourseData={courseDetails}
                    page={pageContent}
                    setPage={setPageContent}
                    total={totalClassCount}
                    courseDetails={courseDetails}
                  />
                </Box>
              </Box>
              <Grid item xs={12} sm={4} sx={{ px: { xs: 2 }, py: { xs: 2 } }}>
                <Paper elevation={2} sx={{ p: 2 }}>
                  {previewContents?.contents && (
                    <Box sx={{ width: '100%', height: '270px', position: 'relative' }}>
                      <Box
                        variant="contained"
                        onClick={() => handleVideoClick(previewContents?.contents[0]?.video_url)}
                        sx={{
                          width: '100%',
                          height: '100%',
                          paddingTop: '56.25%',
                          cursor: 'pointer',
                          backgroundImage: `url(https://img.youtube.com/vi/${previewContents?.contents[0]?.video_url}/maxresdefault.jpg)`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                          borderRadius: 0,
                          position: 'relative',
                          overflow: 'hidden',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(0,0,0,0.3)',
                          },
                        }}
                      >
                        {/* Centered Play Button */}
                        <Box
                          sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            zIndex: 1,
                          }}
                        >
                          <CardMedia
                            component="img"
                            alt="play button"
                            src={PlayCircle}
                            sx={{
                              width: '64px',
                              height: '64px',
                              transition: 'transform 0.3s',
                              '&:hover': {
                                transform: 'scale(1.1)',
                              },
                            }}
                          />
                        </Box>

                        {/* Bottom Text */}
                        <Typography
                          variant="subtitle1"
                          sx={{
                            position: 'absolute',
                            bottom: '16px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            color: 'white',
                            fontWeight: 'bold',
                            zIndex: 1,
                            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                          }}
                        >
                          Preview this course
                        </Typography>
                      </Box>
                    </Box>
                  )}
                  {courseDetails && (
                    <Box mt={1.5} p={2}>
                      {isEnrolled && (
                        <Stack spacing={2}>
                          <Button
                            variant="contained"
                            onClick={() => {
                              if (token) {
                                // eslint-disable-next-line no-unused-expressions
                                courseDetails?.course_type === 'FREE'
                                  ? freeCourseEnroll()
                                  : CourseEnroll();
                              } else {
                                navigate(paths.public.quick_register(courseDetails?._id));
                              }
                            }}
                            sx={{
                              mb: 2,
                              backgroundColor: '#1A447B',
                              color: 'white',
                              borderRadius: '5px',
                              textTransform: 'none',
                              padding: '10px 18px',
                              width: '100%',
                              fontWeight: 'bold',
                              '&:hover': {
                                backgroundColor: '#1A3360',
                              },
                            }}
                          >
                            Go to course
                          </Button>
                        </Stack>
                      )}
                      <Stack spacing={2}>
                        {/* Duration */}
                        <Stack direction="row" justifyContent="space-between">
                          <Typography sx={{ fontSize: '14px', color: '#212B36' }} fontWeight={500}>
                            Duration
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={400}>
                            {courseDetails?.duration}
                          </Typography>
                        </Stack>

                        {/* Topics Covered */}
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          spacing={2}
                          alignItems="flex-start"
                        >
                          <Typography
                            sx={{ fontSize: '14px', color: '#212B36', whiteSpace: 'nowrap' }}
                            fontWeight={500}
                          >
                            Topics Covered
                          </Typography>

                          <Box
                            sx={{
                              flex: 1,
                              textAlign: 'right',
                              wordBreak: 'break-word',
                              whiteSpace: 'normal',
                            }}
                          >
                            <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={400}>
                              {courseDetails?.topics_covered?.map(
                                (topic, index, arr) =>
                                  `${topic}${index !== arr.length - 1 ? ', ' : ''}`
                              )}
                            </Typography>
                          </Box>
                        </Stack>

                        {/* Grade */}
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="flex-start"
                          spacing={3}
                        >
                          <Typography
                            sx={{ fontSize: '14px', color: '#212B36', whiteSpace: 'nowrap' }}
                            fontWeight={500}
                          >
                            Grades
                          </Typography>

                          <Box
                            sx={{
                              flex: 1,
                              textAlign: 'right', // start from the left
                              wordBreak: 'break-word',
                              overflowWrap: 'break-word',
                              whiteSpace: 'normal',
                            }}
                          >
                            <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={400}>
                              {courseDetails?.grades?.map(
                                (grade, index, arr) =>
                                  `${grade.title}${index < arr.length - 1 ? ', ' : ''}`
                              )}
                            </Typography>
                          </Box>
                        </Stack>

                        {/* Language */}
                        <Stack direction="row" justifyContent="space-between">
                          <Typography sx={{ fontSize: '14px' }} fontWeight={500}>
                            Language
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={500}>
                            {courseDetails?.video_language
                              ? courseDetails.video_language
                                  .toLowerCase()
                                  .replace(/\b\w/g, (char) => char.toUpperCase())
                              : ''}{' '}
                          </Typography>
                        </Stack>
                        {courseDetails?.is_kit_required && (
                          <Stack direction="row" justifyContent="space-between">
                            <Typography
                              sx={{ fontSize: '14px', color: '#212B36' }}
                              fontWeight={500}
                            >
                              Require kit
                            </Typography>
                            <Label
                              variant="soft"
                              sx={{
                                backgroundColor: '#FFF6D5',
                                color: '#1A447B',
                                border: '1px solid #E5C5A1',
                                p: 1,
                              }}
                            >
                              Yes click here
                            </Label>
                          </Stack>
                        )}
                      </Stack>

                      <Stack spacing={2}>
                        <Box
                          sx={{
                            backgroundColor: '#FAFAFA',
                            borderRadius: '8px',
                            padding: '16px',
                            mt: 2,
                          }}
                        >
                          <Typography fontWeight={400} sx={{ mb: 1 }}>
                            Projects
                          </Typography>

                          {courseDetails?.projects?.map((project, index) => (
                            <Typography key={index} sx={{ color: '#616161', fontSize: '14px' }}>
                              • {project}
                            </Typography>
                          ))}
                        </Box>
                      </Stack>
                      {!isEnrolled && courseDetails?.course_type === 'PAID' && (
                        <Button
                          variant="contained"
                          // href={`${token ? paths.public.course_checkout(courseDetails?._id) : `${paths.public.quick_register}?param=${courseDetails?._id}`}`}
                          onClick={() => {
                            if (token) {
                              CourseEnroll();
                            } else {
                              navigate(paths.public.quick_register(courseDetails?._id));
                            }
                          }}
                          sx={{
                            mt: 1,
                            backgroundColor: '#1B3A61',
                            color: 'white',
                            borderRadius: '5px',
                            textTransform: 'none',
                            padding: '10px 18px',
                            width: '100%',
                            fontWeight: 'bold',
                            '&:hover': {
                              backgroundColor: '#1A3360',
                            },
                          }}
                        >
                          Enroll now
                        </Button>
                      )}

                      {!isEnrolled && courseDetails?.course_type === 'PAID' && (
                        <Stack spacing={2}>
                          <Box
                            sx={{
                              borderRadius: '8px',
                              padding: '12px',
                              mt: 2,
                            }}
                          >
                            <Stack direction="row" justifyContent="space-between">
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: '#637381' }}
                                fontWeight={600}
                              >
                                {courseDetails?.title}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: 'black' }}
                                fontWeight={500}
                              >
                                ₹{courseDetails?.price}
                              </Typography>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between">
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: '#637381' }}
                                fontWeight={600}
                              >
                                Marker Kit
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: 'black' }}
                                fontWeight={500}
                              >
                                ₹0
                              </Typography>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between">
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: '#637381' }}
                                fontWeight={600}
                              >
                                Discount
                              </Typography>
                              {discountPrice && (
                                <Typography
                                  variant="body2"
                                  sx={{ mt: 2, color: 'black' }}
                                  fontWeight={500}
                                >
                                  {discountPrice ? `₹${discountPrice}` : '₹0'}
                                </Typography>
                              )}
                            </Stack>

                            <Divider sx={{ mt: 2, mb: 1, backgroundColor: '#E0E0E0' }} />

                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                                Total
                              </Typography>
                              <Typography variant="body1" sx={{ mt: 2 }} fontWeight={600}>
                                ₹
                                {courseDetails?.offer_price !== 0
                                  ? courseDetails?.offer_price
                                  : courseDetails?.price}
                              </Typography>
                            </Stack>
                          </Box>

                          <Stack spacing={2}>
                            <Box
                              sx={{
                                backgroundColor: '#FAFAFA',
                                borderRadius: '6px',
                                padding: '10px',
                                mt: 2,
                              }}
                            >
                              <Stack>
                                <Typography variant="body2" fontWeight={500}>
                                  Doubt clearance/Support Class
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ mt: 1.5, color: 'gray' }}
                                  fontWeight={500}
                                >
                                  Get instant, personalized doubt clearing and in-depth topic
                                  insights by directly interacting with our trainer. sessions, then
                                  affordable paid classes for further inquiry.
                                </Typography>
                              </Stack>
                            </Box>
                          </Stack>
                        </Stack>
                      )}
                      {!isEnrolled && courseDetails?.course_type === 'FREE' && (
                        <Stack spacing={2}>
                          <Box
                            sx={{
                              borderRadius: '8px',
                              padding: '16px',
                              mt: 2,
                              border: '1px solid #12121226',
                            }}
                          >
                            <Stack direction="row" justifyContent="space-between">
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: '#637381' }}
                                fontWeight={600}
                              >
                                {courseDetails?.title}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: 'black' }}
                                fontWeight={500}
                              >
                                ₹{courseDetails?.price}
                              </Typography>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between">
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: '#637381' }}
                                fontWeight={600}
                              >
                                Marker Kit
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: 'black' }}
                                fontWeight={500}
                              >
                                ₹0
                              </Typography>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between">
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: '#637381' }}
                                fontWeight={600}
                              >
                                Discount
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ mt: 2, color: 'black', fontWeight: 500 }}
                              >
                                {discountPrice ? `₹${discountPrice}` : '₹0'}
                              </Typography>
                            </Stack>

                            <Divider sx={{ mt: 2, mb: 1, backgroundColor: '#E0E0E0' }} />

                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              alignItems="center"
                            >
                              <Typography variant="body1" fontWeight={600}>
                                Total
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography
                                  variant="body1"
                                  fontWeight={600}
                                  sx={{ textDecoration: 'line-through', color: 'gray' }}
                                >
                                  ₹{Number(courseDetails?.price || 0).toLocaleString('en-IN')}
                                </Typography>
                                <Typography
                                  variant="body1"
                                  fontWeight={400}
                                  sx={{ color: '#00A76F' }}
                                >
                                  Free
                                </Typography>
                              </Stack>
                            </Stack>
                          </Box>
                          <Button
                            variant="contained"
                            onClick={() => {
                              if (token) {
                                freeCourseEnroll();
                              } else {
                                router.push(paths.public.quick_register(courseDetails?._id));
                              }
                            }}
                            sx={{
                              mt: 1,
                              backgroundColor: '#1B3A61',
                              color: 'white',
                              borderRadius: '5px',
                              textTransform: 'none',
                              padding: '10px 18px',
                              width: '100%',
                              fontWeight: 'bold',
                              '&:hover': {
                                backgroundColor: '#1A3360',
                              },
                            }}
                          >
                            Enroll for free
                          </Button>
                          {!isEnrolled && (
                            <Stack spacing={2}>
                              <Box
                                sx={{
                                  backgroundColor: '#FAFAFA',
                                  borderRadius: '6px',
                                  padding: '10px',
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
                                    Get instant, personalized doubt clearing and in-depth topic
                                    insights by directly interacting with our trainer. sessions,
                                    then affordable paid classes for further inquiry.
                                  </Typography>
                                </Stack>
                              </Box>
                            </Stack>
                          )}
                        </Stack>
                      )}
                    </Box>
                  )}
                </Paper>
              </Grid>
            </Box>
          )}
        </Box>
      )}
      {courseDetails && token && enrolledModalOpen && (
        <EnrolledModal
          academyContents={academyContents}
          courseId={courseDetails?._id}
          title={courseDetails?.title}
          courseDetails={courseDetails}
          open={enrolledModalOpen}
          onClose={handleEnrolledModalOpen}

          // onClose={() => setEnrolledModalOpen(false)}
        />
      )}
      {previewContents?.contents?.length > 0 && (
        <PreviewModal
          title={courseDetails?.title}
          open={openModal}
          videoUrl={currentVideoUrl}
          handleVideoClick={handleVideoClick}
          onClose={handleCloseModal}
          previewContents={previewContents}
        />
      )}
    </>
  );
}

AcademyCourseSingleView.propTypes = {
  minimal: PropType.bool,
};
