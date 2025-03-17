import React from 'react';

import { Stack, Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { useSettingsContext } from 'src/components/settings';

import CourseCategoryList from './Course-Admin-Category-list';

function CourseCategory() {
  const settings = useSettingsContext();

  return (
    <Stack>
      <MetaHelmet title="Course" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CourseCategoryList />
      </Container>
    </Stack>
  );
}

export default CourseCategory;
