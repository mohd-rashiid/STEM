import React from 'react';
import PropType from 'prop-types';
import YouTube from 'react-youtube';

import { Grid } from '@mui/material';

export default function Youtube({ link, onStateChange }) {
  const opts = {
    playerVars: {
      autoplay: 0,
      controls: 0,
      modestbranding: 1,
      rel: 0,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
      playsinline: 1,
    },
  };

  return (
    <Grid
      container
      className="bg-color"
      sx={{
        width: '100%',
        height: '100%',
        position: 'relative',
        paddingTop: '56.25%', // 16:9 aspect ratio
        borderRadius: '10px',
        overflow: 'hidden',
      }}
    >
      <Grid
        item
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          borderRadius: '10px',
          overflow: 'hidden',
          // Optional shadow
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}
      >
        <YouTube
          videoId={link}
          opts={opts}
          onStateChange={onStateChange}
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
          }}
          iframeClassName="youtube-iframe"
        />
      </Grid>
    </Grid>
  );
}

Youtube.propTypes = {
  link: PropType.any,
  onStateChange: PropType.func,
};

// Add to your global CSS:
// .youtube-iframe {
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100% !important;
//   height: 100% !important;
//   border-radius: 16px; // Match container radius
//   overflow: hidden !important;
//   transform: translateZ(0); // Fix for border-radius clipping in some browsers
// }
