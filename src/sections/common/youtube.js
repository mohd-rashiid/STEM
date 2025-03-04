import React from 'react';
import PropType from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import YouTube from 'react-youtube';

import { styled } from '@mui/material/styles';
import { Grid, Container } from '@mui/material';

const StyledRoot = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));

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
    },
  };

  const handleStateChange = (event) => {
    if (onStateChange) {
      onStateChange(event);
    }
  };

  // const playerRef = useRef(null);

  // Handle when the player is ready
  // const handleOnReady = (event) => {
  //   playerRef.current = event.target; // Store player instance
  // };

  // // Play video
  // const handlePlay = () => {
  //   if (playerRef.current) {
  //     playerRef.current.playVideo();
  //   }
  // };

  // // Stop video
  // const handleStop = () => {
  //   if (playerRef.current) {
  //     playerRef.current.stopVideo();
  //   }
  // };

  return (
    <div>
      <StyledRoot sx={{ marginBottom: 0 }}>
        <Container
          maxWidth="lg"
          sx={{
            paddingLeft: { xs: '0', sm: '16px' },
            paddingRight: { xs: '0', sm: '16px' },
            backgroundColor: 'blue',
          }}
        >
          <Grid container direction="row" width='100%' bgcolor='green' className="bg-color">
            <Grid className="react-player" width='100%' bgcolor='red'>
              <YouTube
                videoId={link}
                id={link}
                opts={opts}
                className="react-player-video"
                iframeClassName="w-100"
                style={
                  {
                    width: '100%'
                  }
                }
                onStateChange={handleStateChange} // Pass the event handler
              />
            </Grid>
          </Grid>
        </Container>
      </StyledRoot>
    </div>
  );
}

Youtube.propTypes = {
  link: PropType.any,
  onStateChange: PropType.func, // Add prop type for onStateChange
};
