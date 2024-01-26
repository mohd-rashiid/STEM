import PropType from 'prop-types';

import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import { Box, Grid, Card, Stack, Button, Container, Typography } from '@mui/material';

import Youtube from 'src/sections/common/youtube';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function SessionView({ minimal }) {

  // const cardData = [
  //   {
  //     title: 'Session 1',
  //     isCompleted: true,
  //     completedPercentage: '100%',
  //   },
  //   {
  //     title: 'Session 2',
  //     isCompleted: true,
  //     completedPercentage: '100%',
  //   },
  //   {
  //     title: 'Session 3',
  //     isCompleted: true,
  //     completedPercentage: '100%',
  //   },
  //   {
  //     title: 'Session 4',
  //     isCompleted: false,
  //     completedPercentage: '80%',
  //   },
  //   {
  //     title: 'Session 5',
  //     isCompleted: false,
  //     completedPercentage: '0%',
  //   },
  //   {
  //     title: 'Session 6',
  //     isCompleted: false,
  //     completedPercentage: '0%',
  //   },
  // ];

  return (
    <>
      {/* <Container maxWidth={settings.themeStretch ? false : 'lg'}> */}
      <Container maxWidth="xl">
        {/* {!minimal && (
          <CustomBreadcrumbs
            heading="Course Details"
            links={[
              {
                name: 'Dashboard',
                href: paths.dashboard.root,
              },

              {
                name: 'Courses',
                href: paths.dashboard.course,
              },
              {
                name: 'Course View',
                href: paths.dashboard.course_view(1),
              },
              {
                name: 'Session View',
              },
            ]}
            action=""
            sx={{
              mb: { xs: 3, md: 5 },
            }}
          />
        )} */}
        <Grid container mt='14px'>
          <Grid md="9">
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography fontSize={24} fontWeight={700}>
                Session 1
              </Typography>
              <Button
                size="small"
                sx={{
                  border: '1px solid #919EAB52',
                  p: '8px',
                  fontWeight: 500,
                  fontSize: '13px',
                  mr:4,
                  '&:hover': {
                    backgroundColor: '#00A76F29',
                    color: '#00A76F',
                    border: 'none',
                  },
                }}
              >
                Mark as completed
              </Button>
            </Box>
            <Typography fontSize={15} fontWeight={400} color="#637381" pt="8px" width="90%">
              Artificial Intelligence (AI) refers to the development of computer systems that can
              perform tasks that typically require human intelligence. These tasks include learning,
              reasoning, problem-solving, perception, speech recognition, and language
              understanding, among others. AI can be broadly categorized into two types: Narrow AI
              (or Weak AI) and General AI (or Strong AI).
            </Typography>
            <Stack>
              <Youtube/>
            </Stack>
          </Grid>
          <Grid md="3">
            {/* <Card sx={{ mr: '24px', mb: '24px', minHeight: '92px' }}> */}
            <Card>
              <Box display="flex" justifyContent="space-between" mx="24px" mt="24px">
                <Typography fontWeight={600} fontSize={14} display="flex" flexDirection="column">
                  Shibili
                  <Stack direction="row" spacing={1} my="12px">
                    <TextSnippetIcon sx={{ color: '#795192' }} />
                    <PlayCircleIcon sx={{ color: '#795192' }} />
                  </Stack>
                </Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

SessionView.propTypes = {
  minimal: PropType.bool,
};
