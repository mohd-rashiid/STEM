import React from 'react';
import PropType from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import YouTube from 'react-youtube';

import { Grid } from '@mui/material';

export default function Youtube({ link, onStateChange }) {
  const opts = {
    playerVars: {
      autoplay: 0,
      controls: 1, 
      modestbranding: 1,
      rel: 0, 
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
    },
  };

  const handleStateChange = (event) => {
    if (onStateChange) {
      onStateChange(event);
    }
  };

  return (
    <Grid container direction="row" pr={1} width="100%" className="bg-color">
      <Grid width="100%">
        <YouTube
          videoId={link}
          id={link}
          opts={opts}
          style={{ position: 'relative' }}
          className="youtube-player-video"
          iframeClassName="w-100"
          onStateChange={handleStateChange} // Pass the event handler
        />
      </Grid>
    </Grid>
  );
}

Youtube.propTypes = {
  link: PropType.any,
  onStateChange: PropType.func, // Add prop type for onStateChange
};