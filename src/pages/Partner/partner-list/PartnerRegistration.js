import React from 'react';

import { Stack } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import PartnerRegistrationView from '../../../sections/auth/partnerRegistration/partner-registration-view';
import Footer from 'src/layouts/main/Footer';
function PartnerRegistration() {
  const mdUp = useResponsive('up', 'md');
  return (
    <Stack
      sx={{
    
        display: 'flex',
       
        marginTop: mdUp ? '-300px' : '-411px',
       
        maxWidth: mdUp ? '53.92%' : '89.92%',
       
      }}
    >
      <PartnerRegistrationView />
    </Stack>
  );
}

export default PartnerRegistration;
