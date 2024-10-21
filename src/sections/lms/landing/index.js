import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack } from '@mui/material';

import useResponsive from 'src/hooks/useResponsive';

import { getAllPublicCourses, getAllCoursesCategories } from 'src/server/api/courses';

import Sidebar from './sidebar';
import CourseListView from '../courses';
import AcademyHero from './academy-hero';
// import AcademyBanner from './academy-banner';

export default function AcademyLandingView() {
  const isWeb = useResponsive('up', 'sm'); // Detects if it's larger than small screens
  const isMobile = useResponsive('down', 'sm'); // Detects if it's a small screen

  const dispatch = useDispatch();
  const { courseList, loading, courseCategoriesList } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.course,
    labModelList: state.labModel.labModel,
    courseCategoriesList: state.Course.courseCategories,
    classList: state.class.classes,
  }));

  const [selectedCourseCategory, setSelectedCourseCategory] = useState({
    title: 'All',
    _id: 1,
  });

  console.log('corse categories list', courseCategoriesList);

  console.log('ALL COURSE LIST', courseList);

  const [coursePage, setCoursePage] = useState(1);

  useEffect(() => {
    const credentials = {
      page: coursePage,
      limit: 8,
      search: '',
      dispatch,
      filterValue: 'ACADEMY',
      labModel: '',
      courseCategory: selectedCourseCategory?._id !== 1 ? selectedCourseCategory?._id : '',
    };

    dispatch(getAllPublicCourses(credentials));
  }, [coursePage, dispatch, selectedCourseCategory?._id]);

  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: '',
      dispatch,
      filterValue: '',
      labModel: '',
    };

    dispatch(getAllCoursesCategories(credentials));
  }, [dispatch]);

  return (
    <Box component="main" sx={{ display: 'flex', width: '100%' }}>
      {/* Sidebar will only render on small screens */}
      {isWeb && (
        <Box sx={{ width: '20%' }}>
          <Sidebar
            courseCategoriesList={courseCategoriesList}
            selectedCourseCategory={selectedCourseCategory}
            setSelectedCourseCategory={setSelectedCourseCategory}
          />
        </Box>
      )}

      <Box sx={{ width: isWeb ? '80%' : '100%' }}>
        <Stack>
          <AcademyHero />
          {/* <AcademyBanner /> */}
          <CourseListView
            courseList={courseList}
            courseCategoriesList={courseCategoriesList}
            selectedCourseCategory={selectedCourseCategory}
            setSelectedCourseCategory={setSelectedCourseCategory}
            coursePage={coursePage}
            setCoursePage={setCoursePage}
            loading={loading}
          />
        </Stack>
      </Box>
    </Box>
  );
}
