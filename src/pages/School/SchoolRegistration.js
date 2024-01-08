import React from 'react';

import { Stack } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import SchoolRegistrationView from '../../sections/auth/schoolRegistration/school-registration-view';

function SchoolRegistration() {
  const mdUp = useResponsive('up', 'md');
  const screenSize = useResponsive('width');
  return (
    <Stack
      sx={{
        position: 'absolute',
        maxWidth: '647px',
        // width: screen425Up ? '348px' : '647px',
        top: mdUp ? '56rem' : '46rem',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    >
      <SchoolRegistrationView />
    </Stack>
  );
}

export default SchoolRegistration;
