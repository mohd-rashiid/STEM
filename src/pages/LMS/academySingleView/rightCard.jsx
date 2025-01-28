import PropTypes from 'prop-types';
import React, { useState } from 'react';

import { Box, Stack, Button, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import PreviewModal from './PreviewModal';

export default function RightCard({ courseDetails, discountPrice, previewContents }) {
  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);

  console.log('previewContents', previewContents);

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    console.log('fdfdfdfdf');

    setOpenModal(false);
    setCurrentVideoUrl(null);
  };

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
        {previewContents?.contents && previewContents?.contents?.length > 0 && (
          <Box sx={{ width: '100%', height: '270px', position: 'relative' }}>
            <Box
              variant="contained"
              onClick={() => handleVideoClick(previewContents?.contents[0]?.video_url)}
              sx={{
                width: '100%',
                height: '100%',
                cursor: 'pointer',
                backgroundColor: '#1A3360',
                boarderradius: 0,
                color: 'white',
                padding: '6px 16px',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                '&:hover': {
                  backgroundColor: '#1A3360',
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  width: '40px',
                  height: '40px',
                  border: '2px solid white',
                  borderRadius: '50%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: '0',
                    height: '0',
                    borderLeft: '10px solid white',
                    borderTop: '6px solid transparent',
                    borderBottom: '6px solid transparent',
                  }}
                />
              </Box>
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
                width: '100%',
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
      <PreviewModal
        title={courseDetails?.title}
        open={openModal}
        videoUrl={currentVideoUrl}
        onClose={handleCloseModal}
        previewContents={previewContents}
      />
    </Box>
  );
}

RightCard.propTypes = {
  courseDetails: PropTypes.any,
  discountPrice: PropTypes.any,
  previewContents: PropTypes.array, // expect an array of content with video_url field
};
