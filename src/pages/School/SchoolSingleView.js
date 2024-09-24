// @mui
// import { useParams } from 'react-router';

import { Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

// components

// Import an example MUI icon

import { paths } from 'src/routes/routes/paths';

// import { IconButton } from 'yet-another-react-lightbox';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs/custom-breadcrumbs';

import SchoolProfileView from 'src/sections/school/school-profile-view';

export default function SchoolDetailsPage() {
  
  return (
    <>
      <MetaHelmet title="School" />
      <Container maxWidth="xl">
        <CustomBreadcrumbs
          heading="School View"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Schools',
              href: paths.dashboard.school,
            },

            {
              name: 'School View',
            },
          ]}
          action="" // add create button here
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />
        <SchoolProfileView  />
      </Container>
    </>
  );
}
