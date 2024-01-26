import React from 'react';

import { Box, Stack } from '@mui/material';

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
        {/* <SchoolRegistrationView /> */}
        <div className="register-view-container">
          <SchoolRegistrationView />
        </div>
        <Box sx={{ minHeight: '550px' }} />
      </Stack>
    </div>
  );
}

export default SchoolRegistration;
