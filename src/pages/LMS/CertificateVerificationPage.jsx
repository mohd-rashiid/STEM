import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Card,
  Stack,
  Button,
  CardMedia,
  TextField,
  Container,
  Typography,
  CircularProgress,
} from '@mui/material';

import rightTic from 'src/assets/other/rightTic.svg';
import invalidIcon from 'src/assets/other/invalid.svg';
import noCertificate from 'src/assets/other/noCertificate.svg';
import { verifyCertificate } from 'src/server/api/certificateTemplate';
import certificatePageBanner from 'src/assets/other/CertificateVerifyBanner.svg';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';

export default function CertificateVerificationPage() {
  const dispatch = useDispatch();
  const { isMobile } = useDevice();

  const { certificate, loading } = useSelector((state) => ({
    loading: state.certificateTemplate.loading,
    certificate: state.certificateTemplate.certificate,
  }));
  const [certificateNumber, setCertificateNumber] = useState('');
  const [isVerify, setIsVerify] = useState(false);

  const handleVerify = () => {
    if (certificateNumber) {
      dispatch(verifyCertificate({ certificateNumber, dispatch, setIsVerify }));
    }
  };

  return (
    <Container maxWidth="xl" disableGutters>
      <Box
        mt={isMobile ? 6 : 0}
        sx={{ width: '100%', minHeight: '55vh', bgcolor: '#F5F8FA', pb: 10 }}
      >
        {/* Full-Width Banner Section */}
        <Box
          sx={{
            width: '100%',
            height: { xs: 200, sm: 250, md: 310 },
            backgroundImage: `url(${certificatePageBanner})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
            },
          }}
        />

        <Stack
          direction="row"
          justifyContent="center"
          mt={{ xs: 3, md: -1.5 }}
          px={isMobile ? 2 : 0}
        >
          <Card
            variant="outlined"
            sx={{
              display: 'flex',
              gap: 1,
              p: 1.5,
              width: { xs: '100%', sm: 450, md: 550 },
              borderRadius: '12px',
              boxShadow: '0px 1px 2px 0px #6A6A6A29',
              position: 'relative',
              zIndex: 1,
              mt: { xs: -8, sm: -6, md: -4 },
            }}
          >
            <TextField
              placeholder="Enter your certificate number"
              value={certificateNumber}
              onChange={(e) => setCertificateNumber(e.target.value)}
              sx={{
                borderRadius: 1,
                width: '100%',
                bgcolor: '#FFFFFF',
                height: '50px',
                '& .MuiInputBase-root': {
                  height: '50px',
                },
              }}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleVerify}
              sx={{
                textTransform: 'none',
                background: 'linear-gradient(to bottom, #00B8D9, #006C9C)',
                color: '#FFFFFF',
                height: '50px',
                minWidth: '80px',
                whiteSpace: 'nowrap',
              }}
            >
              {loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : 'Verify'}
            </Button>
          </Card>
        </Stack>

        {certificateNumber && isVerify && (
          <Stack direction="row" justifyContent="center" mt={5} px={isMobile ? 2 : 0}>
            {certificate?.exists ? (
              <Card
                variant="outlined"
                sx={{
                  borderRadius: '12px',
                  width: { xs: '100%', sm: 450, md: 550 },
                  p: '20px',
                }}
              >
                <CardMedia
                  component="img"
                  src={certificate?.certificate?.image?.url || '/path-to-certificate-image.jpg'}
                  alt="Certificate"
                  sx={{
                    width: '100%',
                    borderRadius: 1,
                    maxHeight: { xs: 300, md: 400 },
                    objectFit: 'contain',
                  }}
                />
                <Typography display="flex" alignItems="center" pt={2} gap={0.5}>
                  <CardMedia
                    component="img"
                    image={rightTic}
                    alt="Verified"
                    sx={{ width: 18, height: 18 }}
                  />
                  This certificate has been issued to{' '}
                  <Typography sx={{ fontWeight: 'bold', color: '#212B36', pl: 0.5 }}>
                    {certificate?.certificate?.name}
                  </Typography>
                </Typography>
              </Card>
            ) : (
              <Card
                variant="outlined"
                sx={{
                  borderRadius: '12px',
                  width: { xs: '100%', sm: 450, md: 550 },
                  p: '20px',
                }}
              >
                <Box
                  sx={{
                    bgcolor: '#FFF5F5',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <CardMedia
                    component="img"
                    src={noCertificate}
                    alt="No Certificate Found"
                    sx={{
                      width: '100%',
                      maxWidth: 300,
                      borderRadius: 1,
                    }}
                  />
                </Box>
                <Typography display="flex" alignItems="center" pt={2} gap={0.5}>
                  <CardMedia
                    component="img"
                    src={invalidIcon}
                    alt="Invalid"
                    sx={{ width: 18, height: 18 }}
                  />
                  Invalid Certificate No.
                </Typography>
              </Card>
            )}
          </Stack>
        )}
      </Box>
    </Container>
  );
}
