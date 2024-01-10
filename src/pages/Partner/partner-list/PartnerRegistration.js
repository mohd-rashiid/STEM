import React from 'react';

import { Stack } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import PartnerRegistrationView from '../../../sections/auth/partnerRegistration/partner-registration-view';

function PartnerRegistration() {
  const mdUp = useResponsive('up', 'md');
  return (
    <Stack
      sx={{
        position: 'absolute',
        maxWidth: '647px',
        // top: '65rem',
        top: mdUp ? '65rem' : '56rem',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    >
      <PartnerRegistrationView />
    </Stack>
  );
}

export default PartnerRegistration;
