import PropTypes from 'prop-types';

// import Container from '@mui/material/Container';
import { Box, Typography } from '@mui/material';

import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';
// import DashboardLoading from 'src/components/loading/DashboardLoading';

import CourseList from './course-list';
import CourseCategories from './course-categories';

export default function CourseListView({
  courseList,
  courseCategoriesList,
  selectedCourseCategory,
  setSelectedCourseCategory,
  coursePage,
  setCoursePage,
  handileSetPage,
  settingsDetails,
  loading,
}) {
  const settings = useSettingsContext();

  const notFound = courseList?.total <= 0;

  return (
    <Box maxWidth={settings.themeStretch ? false : 'lg'} sx={{ mb: 5 }}>
      {courseCategoriesList.courseCategories?.length && (
        <CourseCategories
          list={courseCategoriesList.courseCategories || []}
          selectedCourseCategory={selectedCourseCategory}
          setSelectedCourseCategory={setSelectedCourseCategory}
        />
      )}
      <Box sx={{ mb: 3, color: 'gray', textAlign: 'center' }}>
        <Typography sx={{ fontWeight: 'bold' }}>
          {selectedCourseCategory?.description
            ? selectedCourseCategory?.description
            : 'Explore Coding, Robotics, AI, IoT, STEM and beyond, immerse yourself in interactive, skill-centric learning. Tailored for K-12 students, graduates, educators, and professionals alike.'}
        </Typography>
      </Box>

      {notFound && <EmptyContent filled title="No Data" sx={{ py: 10 }} />}

      <CourseList
        settingsDetails={settingsDetails}
        page={coursePage}
        setPage={setCoursePage}
        handileSetPage={handileSetPage}
        total={courseList?.total}
        course={courseList?.courses}
      />
    </Box>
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
  handileSetPage: PropTypes.any,
  settingsDetails: PropTypes.any,
};
