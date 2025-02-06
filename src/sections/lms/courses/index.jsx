import PropTypes from 'prop-types';

import Container from '@mui/material/Container';
import { Box, Typography } from '@mui/material';

import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import CourseList from './course-list';
import CourseCategories from './course-categories';

export default function CourseListView({
  courseList,
  courseCategoriesList,
  selectedCourseCategory,
  setSelectedCourseCategory,
  coursePage,
  setCoursePage,
  loading,
}) {
  const settings = useSettingsContext();

  const notFound = courseList?.total <= 0;

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'} sx={{ mb: 5, mt: 5 }}>
      <CourseCategories
        list={courseCategoriesList.courseCategories || []}
        selectedCourseCategory={selectedCourseCategory}
        setSelectedCourseCategory={setSelectedCourseCategory}
      />
      <Box sx={{ mb: 3, color: 'gray' }}>
        <Typography sx={{ fontWeight: 'bold' }}>
          {selectedCourseCategory?.description
            ? selectedCourseCategory?.description
            : 'Explore Coding, Robotics, AI, IoT, STEM and beyond, immerse yourself in interactive, skill-centric learning. Tailored for K-12 students, graduates, educators, and professionals alike.'}
        </Typography>
      </Box>
    
      {notFound && <EmptyContent filled title="No Data" sx={{ py: 10 }} />}
      {loading ? (
        <DashboardLoading />
      ) : (
        <CourseList
          page={coursePage}
          setPage={setCoursePage}
          total={courseList?.total}
          course={courseList?.courses}
        />
      )}
    </Container>
  );
}

CourseListView.propTypes = {
  courseList: PropTypes.any,
  courseCategoriesList: PropTypes.any,
  selectedCourseCategory: PropTypes.any,
  setSelectedCourseCategory: PropTypes.any,
  coursePage: PropTypes.any,
  setCoursePage: PropTypes.any,
  loading: PropTypes.any,
};
