import PropTypes from 'prop-types';
import React, { useState, useEffect } from 'react';

import { Close as CloseIcon } from '@mui/icons-material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import { Box, Stack, Dialog, IconButton, Typography } from '@mui/material';

import Scrollbar from 'src/components/scrollbar';

import YoutubeAcademy from './YoutubeAcademy';

export default function PreviewModal({ open, onClose, videoUrl, previewContents, title }) {
  const [currentVideo, setCurrentVideo] = useState(videoUrl);

  useEffect(() => {
    if (open && videoUrl) {
      setCurrentVideo(videoUrl);
    }
  }, [open, videoUrl]);

  const handleVideoChange = (newVideoUrl) => {
    console.log('Video Changed:', newVideoUrl);
    setCurrentVideo(newVideoUrl);
  };

  console.log('previewContents',previewContents);
  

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
        <Box sx={{ overflow: 'hidden', px: 2 }}>
          <YoutubeAcademy key={currentVideo} link={currentVideo} autoplay />
        </Box>
        {/* Video List Below */}
        <Box sx={{ px: 2 }}>
          <Typography variant="h6" fontWeight={600} mb={1}>
            Free Sample Contents:
          </Typography>
          <Scrollbar sx={{ height: 200,pb:9 }}>
            <Stack spacing={1}>
              {previewContents?.contents?.length > 0 &&
                previewContents.contents.map((content, index) => {
                  const videoId = content.video_url.includes('youtube.com/watch?v=')
                    ? content.video_url.split('v=')[1].split('&')[0]
                    : content.video_url;

                  return (
                    <Box
                      key={index}
                      onClick={() => handleVideoChange(content.video_url)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        padding: 1,
                        width: '100%',
                        cursor: 'pointer',
                        '&:hover': { backgroundColor: '#F0F0F0' },
                        '&:hover .play-icon': { opacity: 1 }, // Show Play Circle only when this box is hovered
                      }}
                    >
                      {/* Video Thumbnail */}
                      <Box
                        component="img"
                        src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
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
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          flexGrow: 1,
                        }}
                      >
                        {content.title}
                      </Typography>

                      {/* Play Circle Icon (Hidden by default, shown only on hover) */}
                      <PlayCircleIcon
                        fontSize="small"
                        className="play-icon"
                        sx={{
                          mr: 1,
                          color: '#212B36',
                          marginLeft: 'auto',
                          opacity: 0,
                          transition: 'opacity 0.3s ease-in-out',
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
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  videoUrl: PropTypes.string,
  previewContents: PropTypes.shape({
    contents: PropTypes.arrayOf(
      PropTypes.shape({
        video_url: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
      })
    ),
  }),
  title: PropTypes.string.isRequired,
};
