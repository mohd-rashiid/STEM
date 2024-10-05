import React from 'react';

import { Box, Stack } from '@mui/material';

import PartnerRegistrationView from '../../../sections/auth/partnerRegistration/partner-registration-view';

function PartnerRegistration() {
  return (
    <div className="partner-register-container">
      <Stack
        className="partner-register"
        sx={{
          display: 'flex',
        }}
      >
        <div className="register-view-container">
          <PartnerRegistrationView />
        </div>
        <Box sx={{ minHeight: '550px', mt: 20 }} />
      </Stack>
    </div>
  );
}

export default PartnerRegistration;
