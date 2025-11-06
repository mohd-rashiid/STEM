import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
// import { useSelector } from 'react-redux';

import { Box, Stack, Button, CardMedia, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

// import { useGetToken } from 'src/hooks/useHandleSessions';

// import { TOKEN_PREFIX } from 'src/server/api/http';
import PlayCircle from 'src/assets/other/play_circle.svg';
// import { createStudentCourse } from 'src/server/api/student';

import Label from 'src/components/label';
import PreviewModal from 'src/pages/LMS/academySingleView/PreviewModal';

export default function SchoolCourseRightCard({
  courseDetails,
  discountPrice,
  previewContents,
  academyContents,
}) {
  // const dispatch = useDispatch();
  const navigate = useNavigate();

  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);

  // const { token } = useGetToken(TOKEN_PREFIX);
  // const { enrollCheck } = useSelector((state) => ({
  //   enrollCheck: state.content.enrollCheck,
  // }));
  // const isEnrolled = enrollCheck?.is_enrolled;

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentVideoUrl(null);
  };

  // const freeCourseEnroll = () => {
  //   if (isEnrolled) {
  //     navigate(
  //       academyContents?.contents?.length > 0
  //         ? paths.dashboard.course_content_view(courseDetails?._id)
  //         : paths.dashboard.course_view(courseDetails?.title.replace(/\s+/g, '-'))
  //     );
  //   } else {
  //     const course = courseDetails?._id;
  //     const credentials = {
  //       state: { course },
  //       dispatch,
  //     };
  //     dispatch(createStudentCourse(credentials));
  //   }
  // };

  const contnentView = (courseId) => {
    navigate(paths.dashboard.course_content_view(courseId));
  };

  const isShowPreview =
    previewContents?.contents &&
    previewContents?.contents[0]?.content_materials?.video?.platforms?.find(
      (item) => item?.type === 'ACADEMY'
    );

  return (
    <Box
      sx={{
        p: 1,

        position: 'absolute',
        top: '50px',
        right: { lg: '50px', xl: '100px' },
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
              onClick={() =>
                handleVideoClick(
                  isShowPreview && previewContents?.contents[0]?.content_materials?.video?.video_id
                )
              }
              sx={{
                width: '100%',
                height: '100%',
                paddingTop: '56.25%',
                cursor: 'pointer',
                backgroundImage: `url(https://img.youtube.com/vi/${isShowPreview && previewContents?.contents[0]?.content_materials?.video?.video_id}/maxresdefault.jpg)`,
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
            <Stack spacing={2}>
              <Button
                variant="contained"
                onClick={() => contnentView(courseDetails?._id)}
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
                View Course
              </Button>
            </Stack>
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
              {courseDetails?.is_kit_required && (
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
          </Box>
        )}
      </Stack>
      {/* {courseDetails && token && (
        <EnrolledModal
          academyContents={academyContents}
          courseId={courseId}
          title={courseDetails?.title}
          courseDetails={courseDetails}
          open={enrolledModalOpen}
          onClose={handleEnrolledModalOpen}

          // onClose={() => setEnrolledModalOpen(false)}
        />
      )} */}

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

SchoolCourseRightCard.propTypes = {
  courseDetails: PropTypes.any,
  discountPrice: PropTypes.any,
  previewContents: PropTypes.any,
  academyContents: PropTypes.any,
  // isEnrolled: PropTypes.any,
};
