import PropTypes from 'prop-types';
import React, { useState, useEffect } from 'react';

import { Close as CloseIcon } from '@mui/icons-material';
import { Box, Stack, Dialog, IconButton, Typography } from '@mui/material';

import YoutubeAcademy from './YoutubeAcademy';

export default function PreviewModal({ open, onClose, videoUrl, previewContents, title }) {
  const [currentVideo, setCurrentVideo] = useState(videoUrl);

  useEffect(() => {
    if (open && videoUrl) {
      setCurrentVideo(videoUrl);
    }
  }, [open, videoUrl]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        '& .MuiDialog-paper': {
          overflow: 'hidden',
          maxHeight: '90vh',
        },
      }}
    >
      <Box
        sx={{
          backgroundColor: 'white',
          position: 'relative',
          width: '100%',
        }}
      >
        {/* Close Button */}
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            color: '#616161',
          }}
        >
          <CloseIcon />
        </IconButton>
        {/* Main Video Player */}
        <Box sx={{ mb: 2, px: 2, pt: 2 }}>
          <Typography variant="body1" sx={{ fontWeight: 500 }}>
            Course Preview
          </Typography>
          <Typography variant="h6" fontWeight="bold">
            {title}
          </Typography>
        </Box>
        <Box
          sx={{
            overflow: 'hidden',
            px: 2,
          }}
        >
          <YoutubeAcademy link={currentVideo} autoplay />
        </Box>
        {/* Video List Below */}
        <Box
          sx={{
            px: 2,
            height: '300px',
            overflowY: 'auto',
            scrollbarWidth: 'thin',
            '&::-webkit-scrollbar': {
              width: '6px',
              height: '30px',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#B0B0B0', // Style the scrollbar thumb
              borderRadius: '10px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              backgroundColor: '#909090', // Change thumb color on hover
            },
          }}
        >
          <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
            Free Sample Contents:
          </Typography>
          <Stack spacing={1}>
            {previewContents?.contents?.length > 0 &&
              previewContents.contents.map((content, index) => (
                <Box
                  key={index}
                  onClick={() => setCurrentVideo(content.video_url)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    textTransform: 'none',
                    justifyContent: 'flex-start',
                    padding: 1,
                    width: '100%',
                    '&:hover': { backgroundColor: '#F0F0F0' },
                  }}
                >
                  {/* Video Thumbnail */}
                  <Box
                    component="img"
                    src={`https://img.youtube.com/vi/${content.video_url.split('v=')[1]}/mqdefault.jpg`}
                    alt={content.title}
                    sx={{
                      width: 90,
                      height: 50,
                      marginRight: 2,
                      flexShrink: 0,
                    }}
                  />
                  {/* Video Title */}
                  <Typography
                    variant="body1"
                    fontWeight={500}
                    sx={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {content.title}
                  </Typography>
                </Box>
              ))}
          </Stack>
        </Box>
      </Box>
    </Dialog>
  );
}

PreviewModal.propTypes = {
  open: PropTypes.any,
  onClose: PropTypes.any,
  videoUrl: PropTypes.any,
  previewContents: PropTypes.any,
  title: PropTypes.any,
};
