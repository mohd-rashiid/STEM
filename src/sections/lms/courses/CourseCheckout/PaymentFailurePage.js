import React from 'react';
import { useParams, useNavigate } from 'react-router';

import { Stack, Button, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import failImage from 'src/assets/other/fail_image.png';

import Image from 'src/components/image';

export default function PaymentFailurePage() {
  const navigate = useNavigate();
  const param = useParams();

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{ minHeight: '100vh', textAlign: 'center' }}
    >
      <Image src={failImage} alt="Payment Failed" width={100} height={100} />
      {/* Use <img src={failImage} alt="Payment Failed" width="100" height="100" /> if not using Next.js */}

      <Typography variant="h6" fontWeight={600}>
        Payment Failed
      </Typography>
      <Typography color="text.secondary">Your Payment was unsuccessful</Typography>
      <Button
        onClick={() => navigate(paths.public.course_checkout(param?.id))}
        variant="contained"
        fullWidth
        sx={{ maxWidth: 300, backgroundColor: '#1A447B', borderRadius: 0.5 }}
      >
        Try Again
      </Button>
      <Button
        onClick={() => navigate(paths.public.academy_landing)}
        variant="outlined"
        fullWidth
        sx={{ maxWidth: 300, borderRadius: 0.5 }}
      >
        Back to Home
      </Button>
    </Stack>
  );
}
