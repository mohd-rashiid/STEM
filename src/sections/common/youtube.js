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
    },
  };

  const handleStateChange = (event) => {
    if (onStateChange) {
      onStateChange(event);
    }
  };

  return (
    <div>
      <StyledRoot sx={{ marginBottom: 0 }}>
        <Container
          maxWidth="lg"
          sx={{
            paddingLeft: { xs: '0', sm: '16px' },
            paddingRight: { xs: '0', sm: '16px' },
          }}
        >
          <Grid container direction="row" className="bg-color">
            <Grid className="react-player">
              <YouTube
                videoId={link}
                id={link}
                opts={opts}
                className="react-player-video"
                iframeClassName="w-100"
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
