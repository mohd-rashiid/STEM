import React from 'react';

import { Stack } from '@mui/material';

import SchoolRegistrationView from '../../sections/auth/schoolRegistration/school-registration-view';

function SchoolRegistration() {
  return (
    <div className="partner-register-container">
      <Stack
        className="partner-register"
        sx={{
          display: 'flex',
        }}
      >
        <SchoolRegistrationView />
      </Stack>
    </div>
  );
}

export default SchoolRegistration;
