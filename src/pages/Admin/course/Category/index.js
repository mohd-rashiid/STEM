import { Container, Stack } from '@mui/material';
import React from 'react';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import { useSettingsContext } from 'src/components/settings';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { paths } from 'src/routes/routes/paths';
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
