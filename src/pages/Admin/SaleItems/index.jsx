import { useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import { alpha, useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/routes/paths';

import Label from 'src/components/label';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import SchoolView from './School';
import CourseListView from './CourseListView';
import { Button, ButtonBase, Grid, Stack } from '@mui/material';
import EarnCourse from './earn-course';
import AllCourseShare from './all-course-share';
import EarnReward from './earn-reward';
import { SeoIllustration } from 'src/assets/illustrations';
import { Link } from 'react-router-dom';
import CopyToClipboard from 'react-copy-to-clipboard';
import { useSnackbar } from 'notistack';

export default function SaleItemsListView() {
  const theme = useTheme();
  const settings = useSettingsContext();
  const { enqueueSnackbar } = useSnackbar();
  const [sort, setSort] = useState('school');
  const handleCopy = () => {
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };
  const SPACING = 3;
  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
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

      <Stack sx={{ flexDirection: 'row', gap: '1rem' }}>
        <Stack lg={7.5}>
          <EarnReward
            title={`Earn Rewards for School Registrations!  `}
            description="Register a school directly or share your unique URL to earn rewards for each school that signs up through your link."
            img={<SeoIllustration />}
            action={
              <Stack sx={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                <Grid sx={{ padding: '0' }}>
                  <Button
                    component={Link}
                    to={`${paths.auth.school_registration}`}
                    variant="contained"
                    color="primary"
                    sx={{ fontSize: '14px', paddingX: '10px', color: 'white' }}
                  >
                    Register School
                  </Button>
                </Grid>
                <Grid sx={{ padding: '0', marginLeft: '6px' }}>
                  <CopyToClipboard
                    text={`${paths.auth.school_registration}?ref='12344`}
                    onCopy={handleCopy}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        fontSize: '14px',
                        paddingX: '10px',
                        backgroundColor: '#00A76F',
                        color: 'white',
                      }}
                    >
                      Copy Url
                    </Button>
                  </CopyToClipboard>
                </Grid>
              </Stack>
            }
          />
        </Stack>
        <Stack lg={4.5}>
          <EarnCourse />
        </Stack>
      </Stack>
      <Stack sx={{ marginTop: '1rem' }}>
        <AllCourseShare />
      </Stack>
      {/* <EarnReward
                title={`Earn Rewards for School Registrations!  `}
                description="Register a school directly or share your unique URL to earn rewards for each school that signs up through your link."
                img={<SeoIllustration />}
                action={
                  <Stack sx={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                    <Grid sx={{ padding: '0' }}>
                      <Button
                        variant="contained"
                        color="primary"
                        sx={{ fontSize: '14px', paddingX: '10px', color: 'white' }}
                      >
                        Register School
                      </Button>
                    </Grid>
                    <Grid sx={{ padding: '0', marginLeft: '6px' }}>
                      <Button
                        variant="contained"
                        color="primary"
                        sx={{
                          fontSize: '14px',
                          paddingX: '10px',
                          backgroundColor: '#00A76F',
                          color: 'white',
                        }}
                      >
                        Copy Url
                      </Button>
                    </Grid>
                  </Stack>
                }
              /> */}
      {/* lkjhjk */}
      {/* <EarnReward /> */}

      {/* <EarnCourse /> */}

      {/* <Grid xs={12}>
           
          </Grid> */}
    </Container>
  );
}
