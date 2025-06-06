/* eslint-disable no-unsafe-optional-chaining */
import moment from 'moment';
import { m } from 'framer-motion';
import PropType from 'prop-types';
// import { Link } from 'react-router-dom';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

// import HomeIcon from '@mui/icons-material/Home';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DescriptionIcon from '@mui/icons-material/Description';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import {
  Box,
  Tab,
  Grid,
  Tabs,
  Stack,
  Button,
  CardMedia,
  Typography,
  // IconButton,
  LinearProgress,
} from '@mui/material';

// import { paths } from 'src/routes/routes/paths';
import { useSettingsContext } from 'src/components/settings';

import BookImage from 'src/assets/other/book_open.png';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  // getAcademyCourseContents,
  getallContentsWithsubcontentsSchool,
  getSchoolCourseContentDetails,
} from 'src/server/api/content';
// import { getSchoolCourses } from 'src/server/api/school';

import DashboardLoading from 'src/components/loading/DashboardLoading';

import { getSchoolCourseDetails } from 'src/server/api/schoolCourse';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';
import TabContent from '../SessionView/TabContentSchool';
import CourseContentsCard from './SchoolContentCard';

export default function SchoolContentView({ minimal }) {
  const settings = useSettingsContext();

  const dispatch = useDispatch();
  const params = useParams();
  // const navigate = useNavigate();
  const { isMobile } = useDevice();

  const {
    schoolcontentDetails,
    loading,
    // academyContents,
    schoolContentsAll,
    // schoolCourses,
    studentLoading,
    courseData,
    schoolUserProfile,
  } = useSelector((state) => ({
    schoolcontentDetails: state.content.schoolcontentDetails,
    academyContents: state.content.academyContents,
    schoolContentsAll: state.content.schoolContentsAll,
    loading: state.content.loading,
    schoolCourses: state.school.schoolCourses,
    studentLoading: state.student.loading,
    courseData: state.schoolCourse.schoolCourseDetails,
    schoolUserProfile: state.schoolUser.schoolUserProfile?.school,
  }));

  // console.log('schoolUserProfile',schoolUserProfile);

  const courseDetails = schoolcontentDetails?.content?.course;
  // const courseTitle = academycontentDetails?.content?.course?.title.replace(/\s+/g, '-');
  // const [pageContent, setPageContent] = useState(1);
  // const totalContent = academyContentsAll?.total;
  // const totalClassCount = Math.ceil(totalContent / 10);
  const [activeTab, setActiveTab] = useState('video');
  const [sortedContents, setSortedContents] = useState([]);
  const [currentContentIndex, setCurrentContentIndex] = useState(-1);
  const [contentId, setContentId] = useState(null);
  const [currentSubContentIndex, setCurrentSubContentIndex] = useState(-1);

  // Remove the separate useEffect for localStorage and combine it
  useEffect(() => {
    settings.onUpdate('themeLayout', 'mini');

    // Get ID from localStorage first
    const storedID = localStorage.getItem('schoolcourseId');
    if (!storedID) {
      console.error('No schoolCourseId found ');
      // Handle error case (maybe redirect or show error)
      return;
    }
    const credentials = {
      schoolCourseId: storedID, // Use the ID we just got
      dispatch,
    };
    dispatch(getSchoolCourseDetails(credentials));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);


  const isSubscribed =
    schoolUserProfile?.current_subscription?.payment_status === 'paid' &&
    moment().isBefore(moment(schoolUserProfile?.current_subscription?.end_date));

  const findFirstAccessibleContent = useCallback(() => {
    if (!schoolContentsAll?.contents) return null;

    for (let i = 0; i < schoolContentsAll.contents.length; i += 1) {
      const content = schoolContentsAll.contents[i];

      // Check main content first
      if (content.mainContent && (content.mainContent.is_free || isSubscribed)) {
        return content.mainContent._id;
      }

      // Then check subcontents
      for (let j = 0; j < content.subContents.length; j += 1) {
        if (content.subContents[j].is_free || isSubscribed) {
          return content.subContents[j]._id;
        }
      }
    }

    return null; // No accessible content found
  }, [schoolContentsAll, isSubscribed]);
  // Set initial contentId to the first content's ID
  useEffect(() => {
    if (schoolContentsAll?.contents?.length > 0 && !contentId) {
      const accessibleContentId = findFirstAccessibleContent();
      if (accessibleContentId) {
        setContentId(accessibleContentId);
      }
    }
  }, [schoolContentsAll, contentId, findFirstAccessibleContent]);


  // eslint-disable-next-line react-hooks/exhaustive-deps
  const checkIfMaincontentVideo = useCallback(() => {
    if (!contentId) return false;

    return schoolContentsAll?.contents?.some(
      (content) =>
        content.mainContent?._id === contentId &&
        content.subContents.length > 0 &&
        (content.mainContent.is_free || isSubscribed)
    );
  }, [contentId, schoolContentsAll, isSubscribed]);

    const hasSubContents = checkIfMaincontentVideo();

  useEffect(() => {
    if (hasSubContents) {
      setActiveTab('document');
    } else if (schoolcontentDetails?.content?.video_url) {
      setActiveTab('video');
    } else {
      setActiveTab('document');
    }
  }, [contentId, hasSubContents, schoolcontentDetails?.content?.video_url]);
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
  // useEffect(() => {
  //   const filterData = { course: params?.id };
  //   const credentials = { search: '', page: '', limit: '', state: { filterData } };
  //   dispatch(getSchoolCourses(credentials));
  // }, [dispatch, params?.id]);

  // useEffect(() => {
  //   if (params?.id) {
  //     dispatch(
  //       getAcademyCourseContents({
  //         page: pageContent,
  //         search: '',
  //         limit: 10,
  //         courseId: params?.id,
  //         dispatch,
  //       })
  //     );
  //   }
  // }, [dispatch, params?.id, pageContent]);

  useEffect(() => {
    if (contentId) {
      dispatch(getSchoolCourseContentDetails({ contentId, dispatch }));
    }
  }, [dispatch, contentId]);

  useEffect(() => {
    if (params?.id) {
      dispatch(getallContentsWithsubcontentsSchool({ courseId: params?.id, dispatch }));
    }
  }, [params?.id, dispatch]);

  useEffect(() => {
    setSortedContents(schoolContentsAll?.contents || []);
  }, [schoolContentsAll]);


  console.log('isSubscribed', isSubscribed);

  // Handle next content navigation

  const handleNext = () => {
    let nextContentIndex = currentContentIndex;
    let nextSubIndex = currentSubContentIndex;
    let found = false;

    // First try to find next accessible content within current content's subcontents
    if (currentSubContentIndex !== -1) {
      const currentContent = sortedContents[currentContentIndex];
      for (let i = currentSubContentIndex + 1; i < currentContent.subContents.length; i += 1) {
        if (currentContent.subContents[i].is_free || isSubscribed) {
          nextSubIndex = i;
          found = true;
          break;
        }
      }
    }

    // If not found in current subcontents, look in next main contents
    if (!found) {
      for (let i = currentContentIndex + 1; i < sortedContents.length; i += 1) {
        const content = sortedContents[i];

        // Check main content first
        if (content.mainContent.is_free || isSubscribed) {
          nextContentIndex = i;
          nextSubIndex = -1;
          found = true;
          break;
        }

        // If main content is locked, check subcontents
        for (let j = 0; j < content.subContents.length; j += 1) {
          if (content.subContents[j].is_free || isSubscribed) {
            nextContentIndex = i;
            nextSubIndex = j;
            found = true;
            break;
          }
        }
        if (found) break;
      }
    }

    if (found) {
      const nextContent = sortedContents[nextContentIndex];
      const newContentId =
        nextSubIndex === -1
          ? nextContent.mainContent._id
          : nextContent.subContents[nextSubIndex]._id;

      setContentId(newContentId);
      setCurrentContentIndex(nextContentIndex);
      setCurrentSubContentIndex(nextSubIndex);
    }
  };

  // Handle previous content navigation (skip locked contents)
  const handlePrevious = () => {
    let prevContentIndex = currentContentIndex;
    let prevSubIndex = currentSubContentIndex;
    let found = false;

    // First try to find previous accessible content within current content's subcontents
    if (currentSubContentIndex !== -1) {
      const currentContent = sortedContents[currentContentIndex];
      for (let i = currentSubContentIndex - 1; i >= 0; i -= 1) {
        if (currentContent.subContents[i].is_free || isSubscribed) {
          prevSubIndex = i;
          found = true;
          break;
        }
      }
    }

    // If not found in current subcontents, look in previous main contents
    if (!found) {
      for (let i = currentContentIndex - 1; i >= 0; i -= 1) {
        const content = sortedContents[i];

        // Check subcontents first (from last to first)
        for (let j = content.subContents.length - 1; j >= 0; j -= 1) {
          if (content.subContents[j].is_free || isSubscribed) {
            prevContentIndex = i;
            prevSubIndex = j;
            found = true;
            break;
          }
        }

        // If no accessible subcontents, check main content
        if ((!found && content.mainContent.is_free) || isSubscribed) {
          prevContentIndex = i;
          prevSubIndex = -1;
          found = true;
          break;
        }
        if (found) break;
      }
    }

    if (found) {
      const prevContent = sortedContents[prevContentIndex];
      const newContentId =
        prevSubIndex === -1
          ? prevContent.mainContent._id
          : prevContent.subContents[prevSubIndex]._id;

      setContentId(newContentId);
      setCurrentContentIndex(prevContentIndex);
      setCurrentSubContentIndex(prevSubIndex);
    }
  };

  // Get title for next accessible content
  const getNextContentTitle = () => {
    for (let i = currentContentIndex; i < sortedContents.length; i += 1) {
      const content = sortedContents[i];

      // Start checking from next subcontent if we're in the same main content
      const startSubIndex = i === currentContentIndex ? currentSubContentIndex + 1 : 0;

      // Check subcontents first
      for (let j = startSubIndex; j < content?.subContents.length; j += 1) {
        if (content?.subContents[j].is_free || isSubscribed) {
          return content?.subContents[j].title;
        }
      }

      // Check main content if we're not in the same main content
      if ((i !== currentContentIndex && content?.mainContent.is_free) || isSubscribed) {
        return content?.mainContent.title;
      }
    }
    return 'No more accessible content';
  };

  // Get title for previous accessible content
  const getPreviousContentTitle = () => {
    for (let i = currentContentIndex; i >= 0; i -= 1) {
      const content = sortedContents[i];

      // Start checking from previous subcontent if we're in the same main content
      const startSubIndex =
        i === currentContentIndex ? currentSubContentIndex - 1 : content.subContents.length - 1;

      // Check subcontents first
      for (let j = startSubIndex; j >= 0; j -= 1) {
        if (content.subContents[j].is_free || isSubscribed) {
          return content.subContents[j].title;
        }
      }

      // Check main content if we're not in the same main content
      if ((i !== currentContentIndex && content.mainContent.is_free) || isSubscribed) {
        return content.mainContent.title;
      }
    }
    return 'No previous accessible content';
  };

  // Check if next button should be disabled
  // Check if next button should be disabled
  const isNextDisabled = () => {
    // Check if there are any accessible contents after current position
    for (let i = currentContentIndex; i < sortedContents.length; i += 1) {
      const content = sortedContents[i];

      // Start checking from next subcontent if we're in the same main content
      const startSubIndex = i === currentContentIndex ? currentSubContentIndex + 1 : 0;

      // Check subcontents
      for (let j = startSubIndex; j < content?.subContents.length; j += 1) {
        if (content?.subContents[j].is_free || isSubscribed) {
          return false;
        }
      }

      // Check main content if we're not in the same main content
      if ((i !== currentContentIndex && content.mainContent.is_free) || isSubscribed) {
        return false;
      }
    }
    return true;
  };

  // Check if previous button should be disabled
  const isPreviousDisabled = () => {
    // Check if there are any accessible contents before current position
    for (let i = currentContentIndex; i >= 0; i -= 1) {
      const content = sortedContents[i];

      // Start checking from previous subcontent if we're in the same main content
      const startSubIndex =
        i === currentContentIndex ? currentSubContentIndex - 1 : content.subContents.length - 1;

      // Check subcontents
      for (let j = startSubIndex; j >= 0; j -= 1) {
        if (content.subContents[j].is_free || isSubscribed) {
          return false;
        }
      }

      // Check main content if we're not in the same main content
      if ((i !== currentContentIndex && content.mainContent.is_free) || isSubscribed) {
        return false;
      }
    }
    return true;
  };
  // Handle content card click
  const handleContentClick = (Id) => {
    setContentId(Id);
  };

  const TABS = [];
  if (schoolcontentDetails?.content?.video_url && !hasSubContents) {
    TABS.push({
      value: 'video',
      label: 'Course Video',
      icon: <PlayCircleIcon fontSize="small" />,
    });
  }
  if (schoolcontentDetails?.content?.pdf_url) {
    TABS.push({
      value: 'document',
      label: 'Study Materials',
      icon: <DescriptionIcon fontSize="small" />,
    });
  }
  TABS.push({
    value: 'activity_sheet',
    label: 'Activity Sheet',
    icon: <AssignmentIcon fontSize="small" />,
  });
  return (
    <Box>
      <MetaHelmet title="Content" />

      {(loading || studentLoading) && <LinearProgress color="warning" />}
      <Grid container spacing={3} pt={3}>
        <Grid
          item
          xs={12}
          md={3}
          // sx={{
          //   borderRight: {
          //     md: '1px solid #E9ECEE', // Border only on desktop
          //   },
          // }}
        >
          <Box sx={{ border: '1px solid #E9ECEE', borderRadius: 2, minHeight: '500px' }}>
            <CourseContentsCard
              schoolCourses={courseData}
              courseDetails={courseDetails}
              schoolContents={schoolContentsAll}
              onContentClick={handleContentClick}
              Id={contentId}
              studentProfile={schoolUserProfile}
            />
          </Box>
        </Grid>

        <Grid item xs={12} md={9} sx={{ px: 2 }}>
          <>
            {/* Breadcrumb and Navigation Buttons */}
            {/* <Stack direction="row" alignItems="center" spacing={0} mx={2} mb={2} color="GrayText">
              <IconButton onClick={() => navigate(paths.public.academy_landing)}>
                <HomeIcon fontSize="small" />
              </IconButton> */}
            {/* Breadcrumb links */}
            {/* <Link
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
            </Stack> */}

            <Box mb={2} mx={2} mt={2}>
              <Typography fontSize={24} fontWeight={700}>
                {schoolcontentDetails?.content?.main_content?.title ||
                  schoolcontentDetails?.content?.title}
              </Typography>
            </Box>

            <Stack mt={2} mx={2}>
              <Stack alignItems="center" flexDirection="column" justifyContent="space-between">
                <Stack
                  flexDirection={{ xs: 'column', sm: 'row' }}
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
                  {/* {activeTab === 'video' && ( */}
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={{ xs: 2, sm: 1 }}
                    width={{ xs: '100%', sm: 'auto' }}
                    mt={{ xs: 2, sm: 0 }}
                  >
                    {/* Previous Button */}
                    {/* Previous Button */}
                    <NavigationButton
                      label="Previous"
                      isMobile={isMobile}
                      onClick={handlePrevious}
                      disabled={isPreviousDisabled()}
                      getTitle={getPreviousContentTitle}
                      icon={
                        <SkipPreviousIcon
                          fontSize="small"
                          sx={{
                            color: isPreviousDisabled() ? '#ACACAC' : '#121212',
                          }}
                        />
                      }
                    />

                    {/* Next Button */}
                    <NavigationButton
                      label="Next"
                      isMobile={isMobile}
                      onClick={handleNext}
                      disabled={isNextDisabled()}
                      getTitle={getNextContentTitle}
                      icon={
                        <SkipNextIcon
                          fontSize="small"
                          sx={{
                            color: isNextDisabled() ? '#ACACAC' : '#121212',
                          }}
                        />
                      }
                    />
                  </Box>
                  {/* )} */}
                </Stack>

                {schoolcontentDetails?.content?.is_sub_content && (
                  <Stack direction="row" alignItems="start" px={2} my={2} gap={1} width="100%">
                    <CardMedia component="img" image={BookImage} sx={{ width: 20, height: 20 }} />
                    <Typography fontWeight="bold">
                      {schoolcontentDetails?.content?.title}
                    </Typography>
                  </Stack>
                )}

                {loading && (
                  <Stack sx={{ mt: 2, minHeight: '100vh' }}>
                    <DashboardLoading />
                  </Stack>
                )}

                {!loading && contentId && (
                  <TabContent
                    activeTab={activeTab}
                    isMaincontentVideo={checkIfMaincontentVideo}
                    schoolCourses={courseData}
                    schoolContentsAll={schoolContentsAll}
                    handleNext={handleNext}
                    getTitle={getNextContentTitle}
                  />
                )}

                {!loading && !contentId && (
                  <Stack sx={{ mt: 4 }} alignItems="center">
                    <Typography variant="h6">
                      No accessible content available.
                    </Typography>
                  </Stack>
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
      borderRadius: '5px',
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
SchoolContentView.propTypes = {
  minimal: PropType.bool,
};
