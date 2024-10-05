import { Box, Stack } from '@mui/material';

import Sidebar from './sidebar';
import CourseListView from '../courses';
import AcademyHero from './academy-hero';
// import AcademyBanner from './academy-banner';

export default function AcademyLandingView() {
  return (
    <Box component="main" sx={{ display: 'flex', width: '100%' }}>
        <Box sx={{ width: '20%' }}>
          <Sidebar />
        </Box>

        <Box sx={{ width: '80%' }}>
          <Stack>
            <AcademyHero />
            {/* <AcademyBanner /> */}
            <CourseListView />
          </Stack>
        </Box>
      </Box>
  );
}
