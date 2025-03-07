import PropTypes from 'prop-types';
import React, { useState, useEffect } from 'react';

import { Close as CloseIcon } from '@mui/icons-material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import { Box, Stack, Dialog, IconButton, Typography } from '@mui/material';

import Scrollbar from 'src/components/scrollbar';

import YoutubeAcademy from './YoutubeAcademy';

export default function PreviewModal({
  open,
  onClose,
  videoUrl,
  previewContents,
  title,
  handleVideoClick,
}) {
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
        '& .MuiDialog-paper': {
          paddingBottom: 3.5, // Increased bottom padding for dialog paper
          overflow: 'hidden',
          margin: 2, // Adds margin around the dialog for spacing from viewport edges
        },
      }}
    >
      <Box
        sx={{
          backgroundColor: 'white',
          position: 'relative',
          width: '100%',
          pt: 1,
          pb: 3, // Added bottom padding to main container
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            color: '#616161',
            zIndex: 1,
          }}
        >
          <CloseIcon />
        </IconButton>

        <Box sx={{ mb: 2, px: 2, py: 1 }}>
          <Typography sx={{ fontWeight: 500, fontSize: 12, color: '#212B36' }}>
            Course Preview
          </Typography>
          <Typography variant="body2" fontWeight="bold">
            {title}
          </Typography>
        </Box>

        <Box sx={{ overflow: 'hidden', px: 2, mb: 1.5 }}>
          <YoutubeAcademy key={currentVideo} link={currentVideo} autoplay />
        </Box>

        <Box sx={{ pb: 2 }}>
          {' '}
          {/* Reduced bottom padding here since parent has padding */}
          <Typography variant="body2" px={2} fontWeight={600} mb={1}>
            Free Sample Contents:
          </Typography>
          <Scrollbar
            sx={{
              height: 190,
              // Added bottom padding inside scroll container
              '& .simplebar-content': {
                paddingBottom: '24px !important',
              },
            }}
          >
            <Stack spacing={1}>
              {previewContents?.contents?.map((content, index) => {
                const videoId = content.video_url.includes('youtube.com/watch?v=')
                  ? content.video_url.split('v=')[1].split('&')[0]
                  : content.video_url;

                return (
                  <Box
                    key={index}
                    onClick={() => handleVideoClick(content.video_url)}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      py: 1,
                      px: 2,
                      cursor: 'pointer',
                      '&:hover': { backgroundColor: '#F0F0F0' },
                      '&:hover .play-icon': { opacity: 1 },
                    }}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                      alt={content.title}
                      style={{
                        width: 90,
                        height: 50,
                        marginRight: 16,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      sx={{
                        flexGrow: 1,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {content.title}
                    </Typography>
                    <PlayCircleIcon
                      className="play-icon"
                      sx={{
                        color: '#212B36',
                        opacity: 0,
                        transition: 'opacity 0.3s',
                        ml: 1,
                      }}
                    />
                  </Box>
                );
              })}
            </Stack>
          </Scrollbar>
        </Box>
      </Box>
    </Dialog>
  );
}

PreviewModal.propTypes = {
  open: PropTypes.any,
  onClose: PropTypes.any,
  videoUrl: PropTypes.any,
  previewContents: PropTypes.object,
  title: PropTypes.any,
  handleVideoClick: PropTypes.any,
};
