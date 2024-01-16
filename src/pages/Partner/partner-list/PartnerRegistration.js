import React from 'react';

import { Stack } from '@mui/material';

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
        <PartnerRegistrationView />
      </Stack>
    </div>
  );
}

export default PartnerRegistration;
