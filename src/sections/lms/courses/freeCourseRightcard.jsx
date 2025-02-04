import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { Box, Stack, Button, Divider, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import { createStudentCourse } from 'src/server/api/student';

import PreviewModal from './PreviewModal';
import EnrolledModal from './EnrolledModal';

export default function FreeCourseRightCard({
  courseDetails,
  discountPrice,
  previewContents,
  academyContents,
  isEnrolled,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  const [enrolledModalOpen, setEnrolledModalOpen] = useState(false);

  const { token } = useGetToken(TOKEN_PREFIX);

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };

  const courseId = courseDetails?._id;

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentVideoUrl(null);
  };

  const freeCourseEnroll = () => {
    if (isEnrolled) {
      navigate(
        academyContents?.contents.length > 0
          ? paths.auth.course_content_view(academyContents?.contents[0]?.mainContent?._id)
          : paths.public.course_view(courseId)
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
        right: '100px',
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
                cursor: 'pointer',
                backgroundColor: '#1A3360',
                borderRadius: 1,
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
              <Box
                component="span"
                sx={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: 'white',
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
                    borderLeft: '14px solid black',
                    borderTop: '9px solid transparent',
                    borderBottom: '9px solid transparent',
                  }}
                />
              </Box>
              <Typography
                fontWeight="bold"
                color="white"
                sx={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  whiteSpace: 'nowrap',
                }}
              >
                Preview this course
              </Typography>
            </Box>
          </Box>
        )}

        {courseDetails && (
          <Box mt={2}>
            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" fontWeight={600}>
                  Duration
                </Typography>
                <Typography variant="body2" fontWeight={500}>
                  {courseDetails?.duration}
                </Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" fontWeight={600}>
                  Topics Covered
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {courseDetails?.topicsCovered}
                </Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" fontWeight={600}>
                  Grade
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {courseDetails?.grade}
                </Typography>
              </Stack>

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
                      ₹{Number(courseDetails?.original_price || 0).toLocaleString('en-IN')}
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
                {isEnrolled ? 'Go to course' : 'Enroll for free'}
              </Button>

              <Stack spacing={2}>
                <Box
                  sx={{
                    backgroundColor: '#f5f5f5',
                    borderRadius: '8px',
                    padding: '16px',
                    mt: 2,
                    mb: 2,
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
      {token && (
        <EnrolledModal
          academyContents={academyContents}
          courseId={courseId}
          title={courseDetails?.title}
          open={enrolledModalOpen}
          onClose={() => setEnrolledModalOpen(false)}
        />
      )}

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

FreeCourseRightCard.propTypes = {
  courseDetails: PropTypes.any,
  discountPrice: PropTypes.any,
  previewContents: PropTypes.any,
  academyContents: PropTypes.any,
  isEnrolled: PropTypes.any,
};
