import React from 'react';
// eslint-disable-next-line import/no-unresolved
import { useDevice } from 'hooks/useResponsive';

import { Box, Card, Grid, Stack, Button, Typography, CardContent } from '@mui/material';

function Form() {
  const { isMobile } = useDevice();

  return (
    <div>
      {isMobile === true ? (
          <Box>
            <Card
              className="img-headline"
              sx={{
                backgroundColor: '#212121',
                border: 'none',
                height: 'auto', // Auto height for better responsiveness
                borderRadius: '15px',
                padding: '10px',
                margin: '10px',
                boxShadow: 'none',
              }}
            >
              <Grid container spacing={3}>
                {/* Image - col-6 */}
                <Grid item xs={12} md={12}>
                  <Stack spacing={2} padding={0} className="course-main-image-mobile">
                    <Stack>
                      <img
                        src="/assets/imagesWeb/Courses/online.png"
                        alt="mainimg"
                        style={{ width: '80%', height: '100%', objectFit: 'contain' }}
                      />
                    </Stack>
                  </Stack>
                </Grid>

                {/* Inputs - col-6 */}
                <Grid item xs={12} md={6}>
                  {/* Add your inputs here */}
                  <Stack className="online-offline-course-banner-mobile" sx={{ pt: 0 }}>
                    <Typography className="online-offline-course-banner-title-mobile">
                      Try our free online
                      <br />
                      classes now!
                    </Typography>
                    <Stack>
                      <Typography className="online-offline-course-banner-description-mobile" sx={{ py: 2 }}>
                        Discover a world of knowledge with our free, interactive online classes! Dive into engaging
                        lessons, learn new skills, and expand your horizons—all at your own pace. Get started today and
                        embark on a learning journey tailored just for you!+
                      </Typography>
                    </Stack>
                  </Stack>
                  {/* Submit Button */}
                  <Stack display="flex" sx={{ pt: 0 }}>
                    <a href="https://admin.stem-xpert.com/auth/academy-registration" target="_blank" rel="noreferrer">
                      <Button
                        variant="contained"
                        size="large"
                        className="px-5"
                        sx={{ width: 'auto', backgroundColor: '#05286C', boxShadow: 'none' }}
                      >
                        Try Our Free Class
                      </Button>
                    </a>
                  </Stack>
                </Grid>
              </Grid>
            </Card>
          </Box>
      ) : (
        <Box>
          <Card
            className="img-headline"
            style={{
              backgroundColor: '#212121',
              border: 'none',
              height: '500px',
              borderRadius: '15px',
              padding: '10px',
              margin: '10px',
              boxShadow: 'none',
            }}
          >
            <Grid container spacing={3}>
              {/* Image - col-6 */}
              <Grid item xs={12} md={6}>
                <CardContent
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'end',
                    height: '100%',
                  }}
                >
                  <Stack textAlign="" spacing={2} padding={0}>
                    <Stack display="flex" alignItems="">
                      <img
                        src="/assets/imagesWeb/Courses/online.png"
                        alt="mainimg"
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </Stack>
                  </Stack>
                </CardContent>
              </Grid>

              {/* Inputs - col-6 */}
              <Grid item xs={12} md={6}>
                {/* Add your inputs here */}
                <Stack className="online-offline-course-banner" sx={{ pt: 10 }}>
                  <Typography className="online-offline-course-banner-title">
                    Try our free online
                    <br />
                    classes now!
                  </Typography>

                  <Stack>
                    <Typography className="online-offline-course-banner-description" sx={{ py: 2 }}>
                      Discover a world of knowledge with our free,
                      <br /> interactive online classes! Dive into engaging
                      <br />
                      lessons, learn new skills, and expand your
                      <br /> horizons—all at your own pace. Get started <br />
                      today and embark on a learning journey
                      <br /> tailored just for you!
                    </Typography>
                  </Stack>
                </Stack>
                {/* Submit Button */}
                <Stack display="flex" sx={{ pt: 3 }}>
                  <a href="https://admin.stem-xpert.com/auth/academy-registration " target="_blank" rel="noreferrer">
                    <Button
                      variant="contained"
                      size="large"
                      className="px-5"
                      sx={{ width: 242, backgroundColor: '#05286C', boxShadow: 'none' }}
                    >
                      Try Our Free Class
                    </Button>
                  </a>
                </Stack>
              </Grid>
            </Grid>
          </Card>
        </Box>
      )}
    </div>
  );
}

export default Form;
