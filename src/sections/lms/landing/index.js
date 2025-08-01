import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Container } from '@mui/material';

import useResponsive from 'src/hooks/useResponsive';
// import { useGetToken } from 'src/hooks/useHandleSessions';

// import { TOKEN_PREFIX } from 'src/server/api/http';
import { clearSearchCourse } from 'src/server/store/courses';
import { getAllPublicCourses, getAllCoursesCategories } from 'src/server/api/courses';
import { useSettingsContext } from 'src/components/settings';

import Sidebar from './sidebar';
import CourseListView from '../courses';
import AcademyHero from './academy-hero';
import PopupBanner from './popup-banner';

export default function AcademyLandingView() {
  const isWeb = useResponsive('up', 'sm');
  const dispatch = useDispatch();
  const settings = useSettingsContext();

  // const { token } = useGetToken(TOKEN_PREFIX);

  const { courseList, loading, courseCategoriesList, settingsDetails, gradeFilter, searchCourse } =
    useSelector((state) => ({
      loading: state.Course.loading,
      courseList: state.Course.course,
      courseCategoriesList: state.Course.courseCategories,
      searchCourse: state.Course.searchCourse,
      gradeFilter: state.Course.gradeFilter,
      settingsDetails: state.settings.settingsDetails,
    }));

  const [selectedCourseCategory, setSelectedCourseCategory] = useState({
    title: 'All',
    _id: 1,
  });
  const [coursePage, setCoursePage] = useState(1);

  const [showPopup, setShowPopup] = useState(false);

  const bannerImageUrl = isWeb
    ? settingsDetails?.settings?.web_popup_banner?.url
    : settingsDetails?.settings?.app_popup_banner?.url;

  const isSiteWide = settingsDetails?.settings?.academy_course_discount?.is_site_wide_discount;

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('academyBannerSeen');

    if (bannerImageUrl && isSiteWide && !hasSeenPopup) {
      setShowPopup(true);
      sessionStorage.setItem('academyBannerSeen', 'true');
    }
  }, [bannerImageUrl, isSiteWide]);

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
      grade: gradeFilter?.grade,
      dispatch,
      filterValue: 'ACADEMY',
      labModel: '',
      courseCategory: selectedCourseCategory?._id !== 1 ? selectedCourseCategory?._id : '',
    };
    dispatch(getAllPublicCourses(credentials));
  }, [coursePage, dispatch, gradeFilter?.grade, searchCourse?.search, selectedCourseCategory?._id]);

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

  useEffect(() => {
    settings.onUpdate('themeLayout', settings.themeLayout === 'vertical');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Container
      maxWidth="xl"
      component="main"
      sx={{ display: 'flex', width: '100%', height: '100%' }}
    >
      {showPopup && bannerImageUrl && isSiteWide && (
        <PopupBanner
          open={showPopup}
          onClose={() => setShowPopup(false)}
          imageUrl={bannerImageUrl}
        />
      )}

      {isWeb && (
        <Box
          sx={{
            width: '20%',
            position: 'sticky',
            py: 3,
            top: 110,
            alignSelf: 'flex-start', // ensure no alignment conflict in parent flex
          }}
        >
          <Sidebar
            courseCategoriesList={courseCategoriesList}
            selectedCourseCategory={selectedCourseCategory}
            setSelectedCourseCategory={setSelectedCourseCategory}
          />
        </Box>
      )}

      <Box
        sx={{
          width: isWeb ? '80%' : '100%',
          p: isWeb ? 2 : 0,
          height: '100%',
          mt: isWeb ? 0 : 6.5,
        }}
      >
        <AcademyHero />
        <CourseListView
          courseList={courseList}
          courseCategoriesList={courseCategoriesList}
          selectedCourseCategory={selectedCourseCategory}
          setSelectedCourseCategory={setSelectedCourseCategory}
          coursePage={coursePage}
          settingsDetails={settingsDetails}
          setCoursePage={setCoursePage}
          handileSetPage={handileSetPage}
          loading={loading}
        />
      </Box>
    </Container>
  );
}
