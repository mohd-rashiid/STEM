import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import { Card, Grid, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getExamDetails } from 'src/server/api/exam';

import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import ExamContentList from './ExamContent-list';

export default function CourseSingleView() {
  const settings = useSettingsContext();
  const params = useParams();
  const dispatch = useDispatch();
  const { ExamDetails } = useSelector((state) => ({
    loading: state.enquiry.loading,
    ExamDetails: state.exam.examDetails,
  }));
  console.log(params.id);

  useEffect(() => {
    const credentials = {
      ExamId: params.id,
      // eslint-disable-next-line no-undef
      dispatch,
    };
    dispatch(getExamDetails(credentials));
  }, [dispatch, params.id]);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <CustomBreadcrumbs
        heading="Exam"
        links={[
          {
            name: 'Exam',
            href: paths.dashboard.exams,
          },

          {
            name: 'Exam Details',
          },
        ]}
        action=""
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />
      <Stack>
        <Card
          sx={{
            marginBottom: '1rem',
            padding: '1rem',
            display: 'flex',
            justifyContent: 'space-around',
          }}
        >
          <Grid lg={6}>
            <Typography sx={{ fontSize: '25px', fontWeight: '700' }}>
              Title: {ExamDetails?.title}
            </Typography>
            <Typography sx={{ fontSize: '16px', fontWeight: '400' }}>
              {ExamDetails?.description}
            </Typography>
          </Grid>
          <Grid lg={6}>
            <Typography sx={{ fontSize: '18px', fontWeight: '600', display: 'flex' }}>
              Course:
              <Typography sx={{ fontSize: '18px', fontWeight: '400', marginLeft: '5px' }}>
                {ExamDetails?.course?.title}
              </Typography>
            </Typography>
            <Typography sx={{ fontSize: '18px', fontWeight: '600', display: 'flex' }}>
              Exam Type:
              <Typography sx={{ fontSize: '18px', fontWeight: '400', marginLeft: '5px' }}>
                {ExamDetails?.exam_type}
              </Typography>
            </Typography>
          </Grid>
        </Card>
        <ExamContentList />
      </Stack>
    </Container>
  );
}
