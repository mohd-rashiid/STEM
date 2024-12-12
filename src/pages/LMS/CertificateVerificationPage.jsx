import React, { useState } from 'react';

import { Box, Button, Container, TextField, Typography } from '@mui/material';

import rightTic from 'src/assets/other/rightTic.svg';
import certificatePageBanner from 'src/assets/other/CertificateVerifyBanner.svg';

export default function CertificateVerificationPage() {
  const [certificate, setCertificate] = useState(null);

  const handleVerify = () => {
    // Simulate certificate data (you can replace this with actual API calls)
    setCertificate({
      id: 'CERT12345',
      name: 'Rashid Zain',
      grade: 'Grade 1-2',
      issueDate: '12th May 2024',
    });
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
      {certificate && (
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
            <img
              src="/path-to-certificate-image.jpg"
              alt="Certificate"
              style={{ width: '100%' }}
            />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 2,mb:2 }}>
            <img
              src={rightTic}
              alt="Verified"
              style={{ width: 20, height: 20, marginRight: 8 }}
            />
            <Typography variant="body1" color="textSecondary">
              This certificate has been issued to <strong>{certificate.name}</strong>
            </Typography>
          </Box>
        </Container>
      )}
    </Box>
  );
}