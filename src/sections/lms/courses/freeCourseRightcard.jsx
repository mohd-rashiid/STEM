import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack, Button, Divider, CardMedia, Typography, Link } from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import PlayCircle from 'src/assets/other/play_circle.svg';
import { createStudentCourse } from 'src/server/api/student';
import { getCheckCourseEnroll } from 'src/server/api/content';

import Label from 'src/components/label';
import PreviewModal from './PreviewModal';
import EnrolledModal from './EnrolledModal';

export default function FreeCourseRightCard({
  courseDetails,
  discountPrice,
  previewContents,
  academyContents,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const router = useRouter();

  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  const [enrolledModalOpen, setEnrolledModalOpen] = useState(false);

  const { token } = useGetToken(TOKEN_PREFIX);
  const { enrollCheck } = useSelector((state) => ({
    enrollCheck: state.content.enrollCheck,
  }));
  const isEnrolled = enrollCheck?.is_enrolled;

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };

  const courseId = courseDetails?._id;

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentVideoUrl(null);
  };

  const handleEnrolledModalOpen = () => {
    setEnrolledModalOpen(false);
    console.log('close working');
    // if (courseDetails?._id && token) {
    const credentials = {
      courseId,
      dispatch,
    };
    dispatch(getCheckCourseEnroll(credentials));
    // }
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

  return (
    <Box
      sx={{
        p: 1,

        position: 'absolute',
        top: '50px',
        right: { lg: '100px', xl: '200px' },
        borderRadius: 1,
        width: 350,
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        backgroundColor: 'white',
      }}
    >
      <Stack sx={{ position: 'relative' }}>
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
                borderRadius: 1,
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
                      freeCourseEnroll();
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
                      (topic, index, arr) => `${topic}${index !== arr.length - 1 ? ', ' : ''}`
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
                      (grade, index, arr) => `${grade.title}${index < arr.length - 1 ? ', ' : ''}`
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
                    : ''}
                </Typography>
              </Stack>
              {/* {courseDetails?.is_kit_required && (
                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ fontSize: '14px', color: '#212B36' }} fontWeight={500}>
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
              )} */}
              {courseDetails?.is_kit_required && (
                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ fontSize: '14px', color: '#212B36' }} fontWeight={500}>
                    Kit
                  </Typography>
                  <Link
                    href={paths.public.other_product_view(courseDetails?.other_product?.title)}
                    style={{ textDecoration: 'none' }}
                  >
                    <Label
                      variant="soft"
                      sx={{
                        backgroundColor: '#FFF6D5',
                        color: '#1A447B',
                        border: '1px solid #E5C5A1',
                        p: 1,
                        cursor: 'pointer',
                      }}
                    >
                      Yes click here
                    </Label>
                  </Link>
                  {/* <Stack>
                  <Link
                    href={paths.public.other_product_view(courseDetails?.other_product?._id)}
                    style={{ textDecoration: 'none' }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        // backgroundColor: '#FFF6D5',
                        color: '#637381', // border: '1px solid #E5C5A1',
                        // p: 1,
                      }}
                    >
                      {' '}
                      Yes click here
                    </Typography>
                  </Link>
                </Stack> */}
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

            {!isEnrolled && (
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
                    <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                      {courseDetails?.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2, color: 'black' }} fontWeight={500}>
                      ₹{courseDetails?.price}
                    </Typography>
                  </Stack>

                  {/* <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                      Marker Kit
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2, color: 'black' }} fontWeight={500}>
                      ₹0
                    </Typography>
                  </Stack> */}

                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                      Discount
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2, color: 'black', fontWeight: 500 }}>
                      {discountPrice ? `₹${discountPrice}` : '₹0'}
                    </Typography>
                  </Stack>

                  <Divider sx={{ mt: 2, mb: 1, backgroundColor: '#E0E0E0' }} />

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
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
                      <Typography variant="body1" fontWeight={400} sx={{ color: '#00A76F' }}>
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
                        <Typography variant="body2" sx={{ mt: 2, color: 'gray' }} fontWeight={500}>
                          Get instant, personalized doubt clearing and in-depth topic insights by
                          directly interacting with our trainer. sessions, then affordable paid
                          classes for further inquiry.
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                )}
              </Stack>
            )}
          </Box>
        )}
      </Stack>
      {courseDetails && token && (
        <EnrolledModal
          academyContents={academyContents}
          courseId={courseId}
          title={courseDetails?.title}
          courseDetails={courseDetails}
          open={enrolledModalOpen}
          onClose={handleEnrolledModalOpen}

          // onClose={() => setEnrolledModalOpen(false)}
        />
      )}

      {courseDetails && previewContents?.contents?.length > 0 && (
        <PreviewModal
          title={courseDetails?.title}
          open={openModal}
          videoUrl={currentVideoUrl}
          onClose={handleCloseModal}
          previewContents={previewContents}
          handleVideoClick={handleVideoClick}
        />
      )}
    </Box>
  );
}

FreeCourseRightCard.propTypes = {
  courseDetails: PropTypes.any,
  discountPrice: PropTypes.any,
  previewContents: PropTypes.any,
  academyContents: PropTypes.any,
  // isEnrolled: PropTypes.any,
};
