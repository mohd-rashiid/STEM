import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Card, Button, CardMedia, Container, TextField, Typography } from '@mui/material';

import rightTic from 'src/assets/other/rightTic.svg';
import { verifyCertificate } from 'src/server/api/certificateTemplate';
import certificatePageBanner from 'src/assets/other/CertificateVerifyBanner.svg';

export default function CertificateVerificationPage() {
  const dispatch = useDispatch();
  const [certificatNum, setCertificateNum] = useState('');
  const {  certificate } = useSelector((state) => ({
    loading: state.certificateTemplate.loading,
    certificate: state.certificateTemplate.certificate,
  }));

  console.log('certficate num', certificatNum);

  console.log('verified cerifcatefg', certificate);

  const handleVerify = () => {
    if (certificatNum) {
      dispatch(verifyCertificate({ certificatNum, dispatch }));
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
          alignItems: 'center',
          width: 450,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', borderRadius: 1 }}>
          <TextField
            placeholder="Enter your certificate number"
            value={certificatNum}
            onChange={(e) => setCertificateNum(e.target.value)}
            sx={{
              borderRadius: 1,
              flex: 1,
              mr: 1,
              bgcolor: '#FFFFFF',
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
            }}
          >
            Verify
          </Button>
        </Box>
      </Container>

      {/* Certificate Display Section */}
      {certificate?.exists && (
        <Container
          sx={{
            mt: 4,
            pt: 2,
            borderRadius: 1,
            bgcolor: 'white',
            boxShadow: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: 450,
          }}
        >
          <Box
            sx={{
              border: '1px solid #ddd',
              borderRadius: 2,
              overflow: 'hidden',
              width: '100%',
              maxWidth: 600,
            }}
          >
            <Card>
              <CardMedia
                component="img"
                src={certificate?.image?.url || '/path-to-certificate-image.jpg'}
                alt="Certificate"
                sx={{ width: '100%' }}
              />
            </Card>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 2 }}>
            <CardMedia
              component="img"
              image={rightTic}
              alt="Verified"
              sx={{ width: 20, height: 20, mr: 1 }}
            />
            <Typography variant="body1" color="textSecondary">
              This certificate has been issued to <strong>{certificate?.certificate?.name}</strong>
            </Typography>
          </Box>
        </Container>
      )}
    </Box>
  );
}
