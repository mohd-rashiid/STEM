import React from 'react';

import { Stack } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import SchoolRegistrationView from '../../sections/auth/schoolRegistration/school-registration-view';

function SchoolRegistration() {
  const mdUp = useResponsive('up', 'md');
  // const screenSize = useResponsive('width');
  return (
    <Stack
      sx={{
        display: 'flex',

        marginTop: mdUp ? '-300px' : '-411px',

        maxWidth: mdUp ? '53.92%' : '89.92%',
      }}
    >
      <SchoolRegistrationView />
    </Stack>
  );
}

export default SchoolRegistration;
