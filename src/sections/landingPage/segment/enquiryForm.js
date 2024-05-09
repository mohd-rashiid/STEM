import React from 'react';
import { useLocation } from 'react-router-dom';

import {
  Box,
  Card,
  Grid,
  Stack,
  Button,
  TextField,
  InputLabel,
  Typography,
  CardContent,
} from '@mui/material';

import { useDevice } from '../hooks/useResponsive';

function EnquiryForm() {
  const { isMobile } = useDevice();
  const location = useLocation();

  console.log(location);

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
              {/* Image - col-12 on small screens, col-6 on medium and larger screens */}
              <Grid item xs={12} md={6}>
                <CardContent
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                  }}
                >
                  <Stack textAlign="" spacing={5} padding={0}>
                    <Typography variant="h6" className="enquiry-box-heading-mobile">
                      {location?.pathname === '/college-robotics-ai' ? (
                        <Stack>
                          Get in touch with us for hands-on workshop at your Institution
                        </Stack>
                      ) : (
                        <Stack>
                          For More Details <br /> Contact Us!
                        </Stack>
                      )}
                    </Typography>
                    <Stack display="flex" alignItems="center">
                      <img
                        src="/assets/imagesWeb/Home/chat.png"
                        alt="mainimg"
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxWidth: '150px',
                          objectFit: 'contain',
                        }}
                      />
                    </Stack>
                    <Typography className="enquiry-box-description" textAlign="justify">
                      {`Send our team a quick message with your question, project ideas and we’ll get
                      back to you as soon as possible.We’re pretty responsive and will try to
                      respond in a few hours!`}
                    </Typography>
                  </Stack>
                </CardContent>
              </Grid>

              {/* Inputs - col-12 on small screens, col-6 on medium and larger screens */}
              <Grid item xs={12} md={6}>
                <CardContent className="text-inputs-home">
                  {/* Add your inputs here */}
                  <Stack spacing={2}>
                    <Grid padding={1}>
                      <InputLabel>Name</InputLabel>
                      <input className=" enquiry-form-input  enquiry-form-input-border" />
                    </Grid>
                    <Grid padding={1}>
                      <InputLabel>Phone</InputLabel>
                      <input className=" enquiry-form-input enquiry-form-input-border" />
                    </Grid>
                    <Grid padding={1}>
                      <InputLabel>Email</InputLabel>
                      <input
                        type="email"
                        className="p-2 enquiry-form-input  enquiry-form-input-border"
                      />
                    </Grid>
                    <Grid padding={1}>
                      <InputLabel>Comment or Message</InputLabel>
                      <TextField
                        id="filled-multiline-static"
                        multiline
                        rows={5}
                        // variant="filled"
                        className="enquiry-form-input-comment"
                      />
                    </Grid>

                    {/* Submit Button */}
                    <Stack
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      sx={{ padding: 2 }}
                    >
                      <Button
                        variant="contained"
                        size="large"
                        className="px-5"
                        sx={{ width: '100%', backgroundColor: '#133C8B', boxShadow: 'none' }}
                      >
                        Submit
                      </Button>
                    </Stack>
                  </Stack>
                </CardContent>
              </Grid>
            </Grid>
          </Card>
        </Box>
      ) : (
        <Box sx={{ px: 0 }}>
          <Card
            className="img-headline"
            style={{
              backgroundColor: '#212121',
              border: 'none',
              height: '600px',
              borderRadius: '15px',
              padding: '10px',
              margin: '10px',
              boxShadow: 'none',
              width: '100%',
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
                    justifyContent: 'center',
                    height: '100%',
                  }}
                >
                  <Stack textAlign="" spacing={5} padding={0}>
                    <Typography variant="h6" className="enquiry-box-heading">
                      {location?.pathname === '/college-robotics-ai' ? (
                        <Stack sx={{ fontSize: 34 }}>
                          Get in touch with us for hands-on workshop at your Institution
                        </Stack>
                      ) : (
                        <Stack>
                          For More Details <br /> Contact Us!
                        </Stack>
                      )}
                    </Typography>
                    <Stack display="flex" alignItems="center">
                      <img
                        src="/assets/imagesWeb/Home/chat.png"
                        alt="mainimg"
                        style={{ width: '200px', height: '80%', objectFit: 'contain' }}
                      />
                    </Stack>
                    <Typography className="enquiry-box-description">
                      Send our team a quick message with your question, project ideas and we’ll get
                      back to you as soon as possible. We’re pretty responsive and will try to
                      respond in a few hours!
                    </Typography>
                  </Stack>
                </CardContent>
              </Grid>

              {/* Inputs - col-6 */}
              <Grid item xs={12} md={6}>
                <CardContent className="text-inputs-home">
                  {/* Add your inputs here */}
                  <Grid padding={1}>
                    <InputLabel>Name</InputLabel>

                    <TextField className="enquiry-form-input-border enquiry-form-input" />
                  </Grid>
                  <Grid padding={1}>
                    <InputLabel>Phone</InputLabel>

                    <TextField className="enquiry-form-input-border enquiry-form-input" />
                  </Grid>
                  <Grid padding={1}>
                    <InputLabel>Email</InputLabel>

                    <TextField
                      type="email"
                      className="p-2 enquiry-form-input-border enquiry-form-input"
                    />
                  </Grid>
                  <Grid padding={1}>
                    <InputLabel>Comment or Message</InputLabel>

                    <TextField
                      id=""
                      multiline
                      rows={5}
                      // variant="filled"
                      className="enquiry-form-input-comment"
                    />
                  </Grid>

                  {/* Submit Button */}
                  <Stack
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    sx={{ padding: 2 }}
                  >
                    <Button
                      variant="contained"
                      size="large"
                      className="px-5"
                      sx={{ width: 242, backgroundColor: '#133C8B', boxShadow: 'none' }}
                    >
                      Submit
                    </Button>
                  </Stack>
                </CardContent>
              </Grid>
            </Grid>
          </Card>
        </Box>
      )}
    </div>
  );
}

export default EnquiryForm;
