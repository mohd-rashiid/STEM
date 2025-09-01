/* eslint-disable no-unsafe-optional-chaining */
import { m } from 'framer-motion';
import PropType from 'prop-types';
import { Link } from 'react-router-dom';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import HomeIcon from '@mui/icons-material/Home';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DescriptionIcon from '@mui/icons-material/Description';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import Pagination from '@mui/material/Pagination';

import {
  Box,
  Tab,
  Grid,
  Tabs,
  Stack,
  Button,
  CardMedia,
  Typography,
  IconButton,
  LinearProgress,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import BookImage from 'src/assets/other/book_open.png';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getStudentCourses } from 'src/server/api/student';
import {
  getallContentsWithsubcontents,
  getAcademyCourseContentDetails,
} from 'src/server/api/content';

import DashboardLoading from 'src/components/loading/DashboardLoading';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';
import CourseContentsCard from 'src/sections/lms/courses/SinglViewContentCard';
import { clearAcademyContents } from 'src/server/store/content';

import TabContent from '../School/SessionView/TabContent';

export default function AcademyContentView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const navigate = useNavigate();
  const { isMobile } = useDevice();

  const {
    academycontentDetails,
    loading,
    academyContentsAll,
    studentCourses,
    studentLoading,
  } = useSelector((state) => ({
    academycontentDetails: state.content.academycontentDetails,
    academyContentsAll: state.content.academyContentsAll,
    loading: state.content.loading,
    studentCourses: state.student.studentCourses,
    studentLoading: state.student.loading,
  }));

  const courseDetails = academycontentDetails?.content?.course;
  const courseTitle = academycontentDetails?.content?.course?.title?.replace(/\s+/g, '-');
  const [activeTab, setActiveTab] = useState('video');
  const [sortedContents, setSortedContents] = useState([]);
  const [currentContentIndex, setCurrentContentIndex] = useState(-1);
  const [contentId, setContentId] = useState(null);
  const [currentSubContentIndex, setCurrentSubContentIndex] = useState(-1);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);

  // Set initial contentId to the first content's ID

    useEffect(() => () => dispatch(clearAcademyContents()), [dispatch]);
  
  useEffect(() => {
    if (academyContentsAll?.contents?.length > 0 && !contentId) {
      setContentId(academyContentsAll.contents[0]?.mainContent?._id);
    }
  }, [academyContentsAll, contentId]);

  const checkIfMaincontentVideo = useCallback(
    () =>
      academyContentsAll?.contents?.some(
        (content) => content.mainContent?._id === contentId && content.subContents.length > 0
      ),
    [academyContentsAll, contentId]
  );
  
  const hasSubContents = checkIfMaincontentVideo();

  useEffect(() => {
    if (hasSubContents) {
      setActiveTab('document');
    } else if (academycontentDetails?.content?.video_url) {
      setActiveTab('video');
    } else {
      setActiveTab('document');
    }
  }, [contentId, hasSubContents, academycontentDetails?.content?.video_url]);

  // Update currentContentIndex and currentSubContentIndex when contentId changes
  useEffect(() => {
    if (contentId && sortedContents.length > 0) {
      let foundContentIndex = -1;
      let foundSubIndex = -1;

      sortedContents.forEach((content, index) => {
        if (content.mainContent._id === contentId) {
          foundContentIndex = index;
          foundSubIndex = -1;
        } else {
          content.subContents.forEach((sub, subIndex) => {
            if (sub._id === contentId) {
              foundContentIndex = index;
              foundSubIndex = subIndex;
            }
          });
        }
      });

      if (foundContentIndex !== -1) {
        setCurrentContentIndex(foundContentIndex);
        setCurrentSubContentIndex(foundSubIndex);
      }
    }
  }, [contentId, sortedContents]);

  // Fetch student courses and content data
  useEffect(() => {
    const filterData = { course: params?.id };
    const credentials = { search: '', page: '', limit: '', state: { filterData } };
    dispatch(getStudentCourses(credentials));
  }, [dispatch, params?.id]);

  useEffect(() => {
    if (contentId) {
      dispatch(getAcademyCourseContentDetails({ contentId, dispatch }));
    }
  }, [dispatch, contentId]);

  useEffect(() => {
    if (params?.id) {
      dispatch(getallContentsWithsubcontents({ courseId: params?.id, page, limit: 30, dispatch }));
    }
  }, [params?.id, page, dispatch]);

  
  useEffect(() => {
    setSortedContents(academyContentsAll?.contents || []);
    setTotalPages(Math.ceil(academyContentsAll?.total / 30));
  }, [academyContentsAll]);

  // Handle next content navigation
  const handleNext = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    if (currentSubContentIndex === -1) {
      if (subContents.length > 0) {
        setCurrentSubContentIndex(0);
        setContentId(subContents[0]._id);
      } else if (currentContentIndex < sortedContents.length - 1) {
        const nextContent = sortedContents[currentContentIndex + 1];
        setContentId(nextContent.mainContent._id);
        setCurrentContentIndex((prev) => prev + 1);
      }
    } else if (currentSubContentIndex < subContents.length - 1) {
      const nextSubIndex = currentSubContentIndex + 1;
      setCurrentSubContentIndex(nextSubIndex);
      setContentId(subContents[nextSubIndex]._id);
    } else if (currentContentIndex < sortedContents.length - 1) {
      const nextContent = sortedContents[currentContentIndex + 1];
      setContentId(nextContent.mainContent._id);
      setCurrentContentIndex((prev) => prev + 1);
      setCurrentSubContentIndex(-1);
    }
  };

  // Handle previous content navigation
  const handlePrevious = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    if (currentSubContentIndex > 0) {
      const prevSubIndex = currentSubContentIndex - 1;
      setCurrentSubContentIndex(prevSubIndex);
      setContentId(subContents[prevSubIndex]._id);
    } else if (currentSubContentIndex === 0) {
      setCurrentSubContentIndex(-1);
      setContentId(currentContent.mainContent._id);
    } else if (currentContentIndex > 0) {
      const prevContent = sortedContents[currentContentIndex - 1];
      const prevSubs = prevContent.subContents || [];
      if (prevSubs.length > 0) {
        setCurrentContentIndex((prev) => prev - 1);
        setCurrentSubContentIndex(prevSubs.length - 1);
        setContentId(prevSubs[prevSubs.length - 1]._id);
      } else {
        setContentId(prevContent.mainContent._id);
        setCurrentContentIndex((prev) => prev - 1);
      }
    }
  };

  // Get title for next content
  const getNextContentTitle = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    if (currentSubContentIndex === -1) {
      return subContents[0]?.title || sortedContents[currentContentIndex + 1]?.mainContent?.title;
    }
    if (currentSubContentIndex < subContents.length - 1) {
      return subContents[currentSubContentIndex + 1]?.title;
    }
    return sortedContents[currentContentIndex + 1]?.mainContent?.title;
  };

  // Get title for previous content
  const getPreviousContentTitle = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    if (currentSubContentIndex > 0) {
      return subContents[currentSubContentIndex - 1]?.title;
    }
    if (currentSubContentIndex === 0) {
      return currentContent.mainContent.title;
    }
    const prevContent = sortedContents[currentContentIndex - 1];
    const prevSubs = prevContent?.subContents || [];
    return prevSubs[prevSubs.length - 1]?.title || prevContent?.mainContent?.title;
  };

  // Handle content card click
  const handleContentClick = (Id) => {
    setContentId(Id);
  };

  const handleSetPage = (event, newPage) => {
    setPage(newPage);
    // Reset content selection when page changes
    setContentId(null);
    setCurrentContentIndex(-1);
    setCurrentSubContentIndex(-1);
  };

  const TABS = [];
  if (academycontentDetails?.content?.video_url && !hasSubContents) {
    TABS.push({
      value: 'video',
      label: 'Video',
      icon: <PlayCircleIcon fontSize="small" />,
    });
  }
  if (academycontentDetails?.content?.pdf_url) {
    TABS.push({
      value: 'document',
      label: 'Materials',
      icon: <DescriptionIcon fontSize="small" />,
    });
  }
  TABS.push({
    value: 'activity_sheet',
    label: 'Activity Sheet',
    icon: <AssignmentIcon fontSize="small" />,
  });

  
  return (
    <Box sx={{ borderTop: '1px solid #E9ECEE' }}>
      <MetaHelmet title="Content" />

      {(loading || studentLoading) && <LinearProgress color="warning" />}
      <Grid container spacing={3} pt={3}>
        <Grid
          item
          xs={12}
          md={3}
          sx={{
            borderRight: {
              md: '1px solid #E9ECEE', // Border only on desktop
            },
          
          }}
        >
          <CourseContentsCard
            studentCourses={studentCourses}
            courseDetails={courseDetails}
            academyContents={academyContentsAll}
            onContentClick={handleContentClick}
            Id={contentId}
          />
          
          {/* Moved pagination inside the left column */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handleSetPage}
                className="custom-pagination"
                sx={{
                  '& .MuiPaginationItem-root': {
                    color: 'text.primary',
                  },
                  '& .Mui-selected': {
                    backgroundColor: 'primary.main',
                    color: 'primary.contrastText',
                  },
                }}
              />
            </Box>
          )}
        </Grid>

        <Grid item xs={12} md={9} sx={{ px: 2 }}>
          <>
            {/* Breadcrumb and Navigation Buttons */}
            <Stack direction="row" alignItems="center" spacing={0} mx={2} mb={2} color="GrayText">
              <IconButton onClick={() => navigate(paths.public.academy_landing)}>
                <HomeIcon fontSize="small" />
              </IconButton>
              {/* Breadcrumb links */}
              <Link
                to={paths.public.student_courses}
                style={{ textDecoration: 'none', color: 'GrayText' }}
              >
                <Typography variant="subtitle2">/&nbsp; My Learning</Typography>
              </Link>
              <Link
                to={paths.public.course_view(courseTitle)}
                style={{ textDecoration: 'none', color: 'GrayText' }}
              >
                <Typography variant="subtitle2">&nbsp; /&nbsp; Course Details</Typography>
              </Link>
            </Stack>

            <Box mb={2} mx={2}>
              <Typography fontSize={24} fontWeight={700}>
                {academycontentDetails?.content?.main_content?.title ||
                  academycontentDetails?.content?.title}
              </Typography>
            </Box>

            <Stack mt={2} mx={2}>
              <Stack alignItems="center" flexDirection="column" justifyContent="space-between">
                <Stack
                  flexDirection={{ xs: 'column', sm: 'row' }} // column on mobile, row on larger screens
                  alignItems="center"
                  justifyContent="space-between"
                  gap={2}
                  width="100%"
                >
                  <Tabs
                    value={activeTab}
                    onChange={(e, newValue) => setActiveTab(newValue)}
                    sx={{
                      '& .MuiTabs-indicator': { backgroundColor: '#1A447B' },
                      width: '100%',
                      borderBottom: '1px solid #E9ECEE',
                    }}
                  >
                    {TABS.map((tab) => (
                      <Tab
                        key={tab.value}
                        value={tab.value}
                        label={
                          <Stack direction="row" alignItems="center" gap={1}>
                            {tab.icon}
                            {tab.label}
                          </Stack>
                        }
                        sx={{
                          '&.Mui-selected': {
                            color: '#1A447B',
                            '& svg': { color: '#1A447B' },
                          },
                          textTransform: 'none',
                          color: 'text.secondary',
                          '& svg': {
                            color: 'text.secondary',
                            fontSize: '1.2rem',
                          },
                        }}
                      />
                    ))}
                  </Tabs>
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={{ xs: 2, sm: 1 }}
                    width={{ xs: '100%', sm: 'auto' }}
                    mt={{ xs: 2, sm: 0 }}
                  >
                    {/* Previous Button */}
                    <NavigationButton
                      label="Previous"
                      isMobile={isMobile}
                      onClick={handlePrevious}
                      disabled={currentContentIndex <= 0 && currentSubContentIndex <= 0}
                      getTitle={getPreviousContentTitle}
                      icon={
                        <SkipPreviousIcon
                          fontSize="small"
                          sx={{
                            color:
                              currentContentIndex <= 0 && currentSubContentIndex <= 0
                                ? '#ACACAC'
                                : '#121212',
                          }}
                        />
                      }
                    />

                    {/* Next Button */}
                    <NavigationButton
                      label="Next"
                      isMobile={isMobile}
                      onClick={handleNext}
                      disabled={
                        currentContentIndex === sortedContents.length - 1 &&
                        currentSubContentIndex ===
                          (sortedContents[currentContentIndex]?.subContents?.length - 1 || -1)
                      }
                      getTitle={getNextContentTitle}
                      icon={
                        <SkipNextIcon
                          fontSize="small"
                          sx={{
                            color:
                              currentContentIndex === sortedContents.length - 1 &&
                              currentSubContentIndex ===
                                (sortedContents[currentContentIndex]?.subContents?.length - 1 || -1)
                                ? '#ACACAC'
                                : '#121212',
                          }}
                        />
                      }
                    />
                  </Box>
                </Stack>

                {academycontentDetails?.content?.is_sub_content && (
                  <Stack direction="row" alignItems="start" px={2} my={2} gap={1} width="100%">
                    <CardMedia component="img" image={BookImage} sx={{ width: 20, height: 20 }} />
                    <Typography fontWeight="bold">
                      {academycontentDetails?.content?.title}
                    </Typography>
                  </Stack>
                )}

                {loading ? (
                  <Stack sx={{ mt: 2, minHeight: '100vh' }}>
                    <DashboardLoading />
                  </Stack>
                ) : (
                  <TabContent
                    activeTab={activeTab}
                    isMaincontentVideo={checkIfMaincontentVideo}
                    studentCourses={studentCourses}
                    academyContentsAll={academyContentsAll}
                    handleNext={handleNext}
                    getTitle={getNextContentTitle}
                  />
                )}
              </Stack>
            </Stack>
          </>
        </Grid>
      </Grid>
    </Box>
  );
}

const NavigationButton = ({ label, onClick, disabled, getTitle, icon, isMobile }) => (
  <Button
    variant="outlined"
    onClick={onClick}
    disabled={disabled}
    sx={{
      color: disabled ? '#ACACAC' : '#121212',
      borderColor: '#ACACAC',
      textTransform: 'none',
      borderRadius: { xs: '5px', sm: '24px' },
      padding: '3px 10px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: { xs: '100%', sm: '129px' },
      height: '48px',
      overflow: 'hidden',
      position: 'relative',
      '&.Mui-disabled': {
        color: '#ACACAC',
        borderColor: '#ACACAC',
      },
    }}
  >
    <Stack alignItems="center" display="flex" flexDirection="row" spacing={1}>
      {icon}
      <Typography
        variant="body2"
        sx={{
          fontWeight: 400,
          fontSize: '12px',
          color: disabled ? '#ACACAC' : '#121212',
        }}
      >
        {label}
      </Typography>
    </Stack>
    <Box
      sx={{
        width: '120%',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
        mb: -0.5,
        px: 2,
      }}
    >
      {isMobile ? (
        // Mobile: always auto-scroll
        <m.div
          style={{ display: 'inline-block' }}
          initial={{ x: 0 }}
          animate={{ x: '-100%' }}
          transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
        >
          <Typography sx={{ color: '#121212', fontWeight: 500, fontSize: '14px' }}>
            {getTitle()}
          </Typography>
        </m.div>
      ) : (
        // Desktop: scroll on hover
        <m.div
          style={{ display: 'inline-block' }}
          initial={{ x: 0 }}
          whileHover={{ x: '-100%' }}
          transition={{ duration: 4, ease: 'linear' }}
        >
          <Typography sx={{ color: '#121212', fontWeight: 500, fontSize: '14px' }}>
            {getTitle()}
          </Typography>
        </m.div>
      )}
    </Box>
  </Button>
);

NavigationButton.propTypes = {
  label: PropType.any,
  onClick: PropType.any,
  disabled: PropType.any,
  getTitle: PropType.any,
  icon: PropType.any,
  isMobile: PropType.any,
};
AcademyContentView.propTypes = {
  minimal: PropType.bool,
};