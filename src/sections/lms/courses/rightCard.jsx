import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { Box, Stack, Button, Divider, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';

import PreviewModal from './PreviewModal';

export default function RightCard({
  courseDetails,
  discountPrice,
  previewContents,
  isEnrolled,
  academyContents,
}) {
  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);

  const navigate = useNavigate();
  const { token } = useGetToken(TOKEN_PREFIX);

  // const check = useCallback(() => {
  //   if (isProtected) {
  //     if (!token) {
  //       router.replace(paths.public.academy_landing);
  //     } else {
  //       setChecked(true);
  //     }
  //   }
  // }, [isProtected, router, token]);

  const courseId = courseDetails?._id

  const CourseEnroll = () => {
    if (isEnrolled) {
      navigate(
        academyContents?.contents.length > 0
          ? paths.auth.course_content_view(academyContents?.contents[0]?.mainContent?._id)
          : paths.public.course_view(courseId)
      );
    } else {
      // eslint-disable-next-line no-unused-expressions
      token 
        ? navigate(paths.public.course_checkout(courseDetails?._id)) 
        : navigate(`${paths.public.quick_register}?param=${courseDetails?._id}`); 
    }
  };

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentVideoUrl(null);
  };
  console.log('previewContentsfdfdf', previewContents);

  return (
    <Box
      sx={{
        p: 1,
        position: 'absolute',
        top: '20px',
        right: '100px',
        width: 350,
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        backgroundColor: 'white',
      }}
    >
      <Stack sx={{ position: 'relative' }}>
        {/* Video Player for the First Content in previewContents */}
        {previewContents?.contents && (
          <Box sx={{ width: '100%', height: '270px', position: 'relative' }}>
            <Box
              variant="contained"
              onClick={() => handleVideoClick(previewContents?.contents[0]?.video_url)}
              sx={{
                width: '100%',
                height: '100%',
                cursor: 'pointer',
                backgroundColor: '#1A3360',
                borderRadius: 0,
                color: 'white',
                padding: '6px 16px',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                '&:hover': {
                  backgroundColor: '#1A3360',
                },
              }}
            >
              {/* Play Button - Centered */}
              <Box
                component="span"
                sx={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: 'white', // Black background for the play button
                  borderRadius: '50%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Box
                  component="span"
                  sx={{
                    borderRadius: '2px',
                    width: 0,
                    height: 0,
                    borderLeft: '14px solid black', // White triangle
                    borderTop: '9px solid transparent',
                    borderBottom: '9px solid transparent',
                  }}
                />
              </Box>
              {/* "Preview this course" text - Positioned at the bottom */}
              <Typography
                fontWeight="bold"
                color="white"
                sx={{
                  position: 'absolute',
                  bottom: '16px', // Fixed to the bottom with some spacing
                  left: '50%',
                  transform: 'translateX(-50%)', // Centers it horizontally
                  whiteSpace: 'nowrap',
                }}
              >
                Preview this course
              </Typography>
            </Box>
          </Box>
        )}

        {/* Display Course Details */}
        {courseDetails && (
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

            <Button
              variant="contained"
              // href={`${token ? paths.public.course_checkout(courseDetails?._id) : `${paths.public.quick_register}?param=${courseDetails?._id}`}`}
              onClick={() => {
                if (token) {
                  CourseEnroll();
                } else {
                  navigate(`${paths.public.quick_register}?param=${courseDetails?._id}`);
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
              {isEnrolled ? 'Go to course' : 'Enroll now'}
            </Button>

            <Stack spacing={2}>
              <Box
                sx={{
                  borderRadius: '8px',
                  padding: '16px',
                  mt: 2,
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

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                    Marker Kit
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 2, color: 'black' }} fontWeight={500}>
                    ₹0
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                    Discount
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 2, color: 'black' }} fontWeight={500}>
                    ₹{discountPrice}
                  </Typography>
                </Stack>

                <Divider sx={{ mt: 2, mb: 1, backgroundColor: '#E0E0E0' }} />

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                    Total
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 2 }} fontWeight={600}>
                    ₹{courseDetails?.offer_price}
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
                    <Typography variant="body2" sx={{ mt: 2, color: 'gray' }} fontWeight={500}>
                      Get instant, personalized doubt clearing and in-depth topic insights by
                      directly interacting with our trainer. sessions, then affordable paid classes
                      for further inquiry.
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </Stack>
          </Box>
        )}
      </Stack>

      {/* Video Modal */}
      {previewContents?.contents?.length > 0 && (
        <PreviewModal
          title={courseDetails?.title}
          open={openModal}
          videoUrl={currentVideoUrl}
          onClose={handleCloseModal}
          previewContents={previewContents}
        />
      )}
    </Box>
  );
}

RightCard.propTypes = {
  courseDetails: PropTypes.any,
  discountPrice: PropTypes.any,
  previewContents: PropTypes.any,
  isEnrolled: PropTypes.any,
  academyContents: PropTypes.any,
};
