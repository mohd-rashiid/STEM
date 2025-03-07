import React from 'react';

import { Stack, Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { useSettingsContext } from 'src/components/settings';

import CourseGradeList from './Course-Admin-Grade-list';

function CourseGrade() {
  const settings = useSettingsContext();

  return (
    <Stack>
      <MetaHelmet title="Course Grade" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CourseGradeList />
      </Container>
    </Stack>
  );
}

export default CourseGrade;
