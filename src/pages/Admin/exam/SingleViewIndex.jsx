import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import { Card, Stack, Typography } from '@mui/material';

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
    loading: state.exam.loading,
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
            padding: 4,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Stack>
            <Typography variant="h5" fontWeight={700}>
              Title: {ExamDetails?.title}
            </Typography>
            <Typography variant="subtitle2" fontWeight={400}>
              {ExamDetails?.description}
            </Typography>
          </Stack>
          <Stack>
            <Typography variant="subtitle1" fontWeight={600} display="flex">
              Course:
              <Typography variant="subtitle1" fontWeight={400} pl="5px">
                {ExamDetails?.course?.title}
              </Typography>
            </Typography>
            <Typography variant="subtitle1" fontWeight={600} display="flex">
              Exam Type:
              <Typography variant="subtitle1" fontWeight={400} pl="5px">
                {ExamDetails?.exam_type}
              </Typography>
            </Typography>
          </Stack>
        </Card>
        <ExamContentList />
      </Stack>
    </Container>
  );
}
