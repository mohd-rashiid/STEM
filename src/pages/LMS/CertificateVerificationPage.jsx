import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Button, CardMedia, Container, TextField, Typography } from '@mui/material';

import rightTic from 'src/assets/other/rightTic.svg';
import invalidIcon from 'src/assets/other/invalid.svg';
import noCertificate from 'src/assets/other/noCertificate.svg';
import { verifyCertificate } from 'src/server/api/certificateTemplate';
import certificatePageBanner from 'src/assets/other/CertificateVerifyBanner.svg';

export default function CertificateVerificationPage() {
  const dispatch = useDispatch();

  const { certificate } = useSelector((state) => ({
    loading: state.certificateTemplate.loading,
    certificate: state.certificateTemplate.certificate,
  }));
  const [certificatNum, setCertificateNum] = useState('');
  const [isVerify, setIsVerify] = useState(false);

  console.log('certificate', certificate);

  const handleVerify = () => {
    if (certificatNum) {
      dispatch(verifyCertificate({ certificatNum, dispatch }));
      setIsVerify(true);
    }
  };

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Full-Width Banner Section */}
      <Box
        sx={{
          width: '100%',
          height: '300px',
          backgroundImage: `url(${certificatePageBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      />

      {/* Verification Section */}
      <Container
        sx={{
          mt: -2,
          p: 1,
          borderRadius: 1,
          bgcolor: '#E1E8EB',
          boxShadow: 3,
          display: 'flex',
          flexDirection: 'column',
          width: 450,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            height: '50px',
            width: '100%',
            borderRadius: 1,
          }}
        >
          <TextField
            placeholder="Enter your certificate number"
            value={certificatNum}
            onChange={(e) => setCertificateNum(e.target.value)}
            sx={{
              borderRadius: 1,
              flex: 1,
              mr: 1,
              outline: 'none',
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
            }}
          >
            Verify
          </Button>
        </Box>
      </Container>

      {isVerify &&
        (certificate?.exists ? (
          <Container
            sx={{
              mt: 4,
              pt: 2,
              borderRadius: 1,
              bgcolor: 'white',
              boxShadow: 2,
              width: 450,
              mb: 5,
            }}
          >
            <Box
              sx={{
                overflow: 'hidden',
                width: '100%',
                maxWidth: 600,
              }}
            >
              <Box sx={{ borderRadius: 1 }}>
                <CardMedia
                  component="img"
                  src={certificate?.certificate?.image?.url || '/path-to-certificate-image.jpg'}
                  alt="Certificate"
                  sx={{ width: '100%', borderRadius: 1 }}
                />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'start', mt: 2, mb: 3 }}>
              <CardMedia
                component="img"
                image={rightTic}
                alt="Verified"
                sx={{ width: 20, height: 20, mr: 1 }}
              />
              <Typography variant="body1" sx={{ display: 'flex', mb: 2 }}>
                This certificate has been issued to{' '}
                <Typography sx={{ fontWeight: 'bold', color: '#212B36', ml: 1 }}>
                  {certificate?.certificate?.name}
                </Typography>
              </Typography>
            </Box>
          </Container>
        ) : (
          <Container
            sx={{
              mt: 4,
              pt: 2,
              borderRadius: 1,
              bgcolor: 'white',
              boxShadow: 2,
              display: 'flex',
              flexDirection: 'column',
              width: 450,
              mb: 5,
            }}
          >
            <Box
              sx={{
                borderRadius: 1,
                overflow: 'hidden',
                width: '100%',
                bgcolor: '#FFF5F5',
                maxWidth: 600,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: 250,
              }}
            >
              <CardMedia
                component="img"
                src={noCertificate}
                alt="No Certificate Found"
                sx={{ width: 80, height: 80 }}
              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'start', mt: 2, mb: 2 }}>
              <CardMedia
                component="img"
                src={invalidIcon}
                alt="Invalid"
                sx={{ width: 20, height: 20, mr: 1 }}
              />
              <Typography variant="body1" sx={{ color: '#212B36' }}>
                Invalid Certificate No.
              </Typography>
            </Box>
          </Container>
        ))}
    </Box>
  );
}
