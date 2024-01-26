import PropType from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Container, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllSchoolClass } from 'src/server/api/schoolClass';
import { getAllSchoolCourse } from 'src/server/api/schoolCourse';

import { useTable } from 'src/components/table';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import SessionsList from 'src/sections/course/sessionsList';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function CourseSingleView({ minimal }) {
  const dispatch = useDispatch();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const { role } = useGetRoles();

  const { loading, earningList, schoolCourse } = useSelector((state) => ({
    loading: state.enquiry.loading,
    earningList: state.earning.earning,
    schoolCourse: state.schoolCourse.schoolCourse,
  }));
  console.log(schoolCourse);

  const [searchText, setSearchText] = useState();
  const TABLE_HEAD = [
    { id: 'title', label: 'Course Name' },
    { id: 'class_name', label: 'Class ' },
    { id: 'division_name', label: 'Division' },
    { id: 'percentage', label: 'Percentage' },
    { id: 'startedDate', label: 'Started On' },
    { id: 'completedDate', label: 'Completed On' },
    { id: 'status', label: 'Status' },
    { id: '' },
  ];
  if (role === 'super_admin') {
    TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  }
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: table.rowsPerPage,
      school_class: '',
      school_division: '',
      dispatch,
    };
    dispatch(getAllSchoolCourse(credentials));
  }, [dispatch, searchText, table.page, table.rowsPerPage]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      dispatch,
      limit: 10,
    };
    dispatch(getAllSchoolClass(credentials));
  }, [dispatch]);

  const cardData = [
    {
      id: 1,
      title: 'Session 1',
      isCompleted: true,
      completedPercentage: '100%',
    },
    {
      id: 2,
      title: 'Session 2',
      isCompleted: true,
      completedPercentage: '100%',
    },
    {
      id: 3,
      title: 'Session 3',
      isCompleted: true,
      completedPercentage: '100%',
    },
    {
      id: 4,
      title: 'Session 4',
      isCompleted: false,
      completedPercentage: '80%',
    },
    {
      id: 5,
      title: 'Session 5',
      isCompleted: false,
      completedPercentage: '0%',
    },
    {
      id: 6,
      title: 'Session 6',
      isCompleted: false,
      completedPercentage: '0%',
    },
  ];

  return (
    <>
      {/* <Container maxWidth={settings.themeStretch ? false : 'lg'}> */}
      <Container maxWidth="xl">
        {!minimal && (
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
              },
            ]}
            action=""
            sx={{
              mb: { xs: 3, md: 5 },
            }}
          />
        )}
        <Box>
          <Typography fontSize={24} fontWeight={700}>
            Artificial Intelligence
          </Typography>
          <Typography fontSize={16} fontWeight={500} color="#5119B7" pt="8px">
            9 Sessions{' '}
          </Typography>
          <Typography fontSize={15} fontWeight={400} color="#637381" pt="8px" width="75%">
            Artificial Intelligence (AI) refers to the development of computer systems that can
            perform tasks that typically require human intelligence. These tasks include learning,
            reasoning, problem-solving, perception, speech recognition, and language understanding,
            among others. AI can be broadly categorized into two types: Narrow AI (or Weak AI) and
            General AI (or Strong AI).
          </Typography>
        </Box>
       <SessionsList sessionData={cardData}/>
      </Container>
    </>
  );
}

CourseSingleView.propTypes = {
  minimal: PropType.bool,
};
