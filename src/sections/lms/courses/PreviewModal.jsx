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

  // const handleVideoChange = (newVideoUrl) => {
  //   console.log('fdfdfdf',newVideoUrl);

  //   setCurrentVideo(newVideoUrl);
  // };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        paddingBottom: '5px',
        alignItems: 'center',
        '& .MuiDialog-paper': {
          overflow: 'hidden',
          paddingBottom: 2,
        },
      }}
    >
      <Box
        sx={{
          backgroundColor: 'white',
          position: 'relative',
          width: '100%',
          pt: 1,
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
        {/* Video List Below */}
        <Box sx={{ pb: 3, mb: 3 }}>
          <Typography variant="body2  " px={2} fontWeight={600} mb={1}>
            Free Sample Contents:
          </Typography>
          <Scrollbar sx={{ height: 190, pb: 6, mt: 1.2 }}>
            <Stack spacing={1}>
              {previewContents?.contents?.length > 0 &&
                previewContents.contents.map((content, index) => {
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
                        justifyContent: 'flex-start',
                        py: 1,
                        px: 2,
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
  open: PropTypes.any,
  onClose: PropTypes.any,
  videoUrl: PropTypes.any,
  previewContents: PropTypes.shape({
    contents: PropTypes.arrayOf(
      PropTypes.shape({
        video_url: PropTypes.any,
        title: PropTypes.any,
      })
    ),
  }),
  title: PropTypes.any,
  handleVideoClick: PropTypes.any,
};
