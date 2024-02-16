import React from 'react';
import PropType from 'prop-types';

import { Card, Stack, Typography } from '@mui/material';

function StudentView({ studentData }) {
  return (
    <Card
      sx={{
        marginBottom: '1rem',
        padding: 4,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <Stack>
        <Typography variant="h5" fontWeight={700}>
          {studentData?.name}
        </Typography>
        <Typography variant="subtitle2" fontWeight={400} pt={1}>
          {studentData?.email}
        </Typography>
        <Typography variant="subtitle2" fontWeight={400}>
          {studentData?.phone}
        </Typography>
      </Stack>
    </Card>
  );
}

export default StudentView;

StudentView.propTypes = {
  studentData: PropType.any,
};
