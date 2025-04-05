import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Container } from '@mui/material';

import useResponsive from 'src/hooks/useResponsive';

import { clearSearchCourse } from 'src/server/store/courses';
import { getAllPublicCourses, getAllCoursesCategories } from 'src/server/api/courses';

import Sidebar from './sidebar';
import CourseListView from '../courses';
import AcademyHero from './academy-hero';

export default function AcademyLandingView() {
  const isWeb = useResponsive('up', 'sm');
  // const isMobile = useResponsive('down', 'sm'); // Detects if it's a small screen

  const dispatch = useDispatch();
  const { courseList, loading, courseCategoriesList, searchCourse } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.course,
    courseCategoriesList: state.Course.courseCategories,
    searchCourse: state.Course.searchCourse,
  }));

  const [selectedCourseCategory, setSelectedCourseCategory] = useState({
    title: 'All',
    _id: 1,
  });

  const [coursePage, setCoursePage] = useState(1);

  useEffect(() => {
    dispatch(clearSearchCourse());
  }, [dispatch]);

  useEffect(() => {
    if (searchCourse?.search) {
      setCoursePage(1);
    }
  }, [searchCourse?.search]);

  const handileSetPage = (e, value) => {
    if (searchCourse?.search) {
      setCoursePage(1);
    }
    setCoursePage(value);
  };
  useEffect(() => {
    const credentials = {
      page: coursePage,
      limit: 12,
      search: searchCourse?.search,
      dispatch,
      filterValue: 'ACADEMY',
      labModel: '',
      courseCategory: selectedCourseCategory?._id !== 1 ? selectedCourseCategory?._id : '',
    };

    dispatch(getAllPublicCourses(credentials));
  }, [coursePage, dispatch, searchCourse?.search, selectedCourseCategory?._id]);

  useEffect(() => {
    const credentials = {
      page: '',
      limit: courseCategoriesList?.total || '',
      search: '',
      dispatch,
      filterValue: '',
      labModel: '',
    };

    dispatch(getAllCoursesCategories(credentials));
  }, [courseCategoriesList?.total, dispatch]);

  return (
    <Container
      maxWidth="xl"
      component="main"
      sx={{ display: 'flex', width: '100%', height: '100%' }}
    >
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

      <Box sx={{ width: isWeb ? '80%' : '100%', p: isWeb ? 2 : 0 }}>
        <AcademyHero />
        {/* <AcademyBanner /> */}

        <CourseListView
          courseList={courseList}
          courseCategoriesList={courseCategoriesList}
          selectedCourseCategory={selectedCourseCategory}
          setSelectedCourseCategory={setSelectedCourseCategory}
          coursePage={coursePage}
          setCoursePage={setCoursePage}
          handileSetPage={handileSetPage}
          loading={loading}
        />
      </Box>
    </Container>
  );
}
