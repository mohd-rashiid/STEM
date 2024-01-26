// import { useState } from 'react';
// import { useSnackbar } from 'notistack';

import Container from '@mui/material/Container';
// import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/routes/paths';

import ShareLinkAllCourse from 'src/pages/Common/ShareLinkAllCourse/shareLinkAllCourse';

import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

export default function SaleItemsListView() {
  // const theme = useTheme();
  const settings = useSettingsContext();
  // const { enqueueSnackbar } = useSnackbar();
  // const [sort, setSort] = useState('school');
  // const handleCopy = () => {
  //   enqueueSnackbar('Link copied!', { variant: 'success' });
  // };
  // const SPACING = 3;

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <CustomBreadcrumbs
        heading="Sale Item"
        links={[
          {
            name: 'Dashboard',
            href: paths.dashboard.root,
          },

          {
            name: 'Sale Item',
          },
        ]}
        action=""
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <ShareLinkAllCourse />
    </Container>
  );
}
