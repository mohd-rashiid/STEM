/* eslint-disable no-unsafe-optional-chaining */
import { m } from 'framer-motion';
import PropType from 'prop-types';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import HomeIcon from '@mui/icons-material/Home';
import SkipNextIcon from '@mui/icons-material/SkipNext';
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
  IconButton,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import BookImage from 'src/assets/other/book_open.png';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getStudentCourses } from 'src/server/api/student';
import {
  getAcademyCourseContents,
  getallContentsWithsubcontents,
  getAcademyCourseContentDetails,
} from 'src/server/api/content';

import DashboardLoading from 'src/components/loading/DashboardLoading';

import CourseContentsCard from 'src/sections/lms/courses/SinglViewContentCard';

import TabContent from '../School/SessionView/TabContent';

export default function AcademyContentView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const navigate = useNavigate();

  const { academycontentDetails, loading, academyContents, academyContentsAll, studentCourses } =
    useSelector((state) => ({
      academycontentDetails: state.content.academycontentDetails,
      academyContents: state.content.academyContents,
      academyContentsAll: state.content.academyContentsAll,
      loading: state.content.loading,
      studentCourses: state.student.studentCourses,
    }));

  const courseDetails = academycontentDetails?.content?.course;
  const courseTitle = academycontentDetails?.content?.course?.title.replace(/\s+/g, '-');
  const [pageContent, setPageContent] = useState(1);
  const totalContent = academyContents?.total;
  const totalClassCount = Math.ceil(totalContent / 10);
  const [activeTab, setActiveTab] = useState('video');
  const [sortedContents, setSortedContents] = useState([]);
  const [currentContentIndex, setCurrentContentIndex] = useState(-1);
  const [contentId, setContentId] = useState(null);
  const [currentSubContentIndex, setCurrentSubContentIndex] = useState(-1);

  // Set initial contentId to the first content's ID
  useEffect(() => {
    if (academyContents?.contents?.length > 0 && !contentId) {
      setContentId(academyContents.contents[0]._id);
    }
  }, [academyContents, contentId]);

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
    if (params?.id) {
      dispatch(
        getAcademyCourseContents({
          page: pageContent,
          search: '',
          limit: 10,
          courseId: params?.id,
          dispatch,
        })
      );
    }
  }, [dispatch, params?.id, pageContent]);

  useEffect(() => {
    if (contentId) {
      dispatch(getAcademyCourseContentDetails({ contentId, dispatch }));
    }
  }, [dispatch, contentId]);

  useEffect(() => {
    if (params?.id) {
      dispatch(getallContentsWithsubcontents({ courseId: params?.id, dispatch }));
    }
  }, [params?.id, dispatch]);

  useEffect(() => {
    setSortedContents(academyContentsAll?.contents || []);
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

  // Tabs setup based on content type
  const TABS = [];
  if (academycontentDetails?.content?.video_url) TABS.push({ value: 'video', label: 'Video' });
  if (academycontentDetails?.content?.pdf_url) TABS.push({ value: 'document', label: 'Materials' });
  TABS.push({ value: 'activity sheet', label: 'Activity Sheet' });

  return (
    <Box sx={{ borderTop: '1px solid #D3D3D3' }}>
      <MetaHelmet title="Content" />

      <Grid container spacing={3} pt={3}>
        <Grid item md={3} sx={{ borderRight: '1px solid #D3D3D3' }}>
          <CourseContentsCard
            studentCourses={studentCourses}
            setPageContent={setPageContent}
            count={totalClassCount}
            page={pageContent}
            courseDetails={courseDetails}
            academyContents={academyContentsAll}
            paths={paths}
            onContentClick={handleContentClick}
            Id={contentId}
          />
        </Grid>

        <Grid item md={9}>
          {loading ? (
            <DashboardLoading />
          ) : (
            <>
              {/* Breadcrumb and Navigation Buttons */}
              <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                <IconButton onClick={() => navigate(paths.public.academy_landing)}>
                  <HomeIcon fontSize="small" sx={{ color: '#989898' }} />
                </IconButton>
                {/* Breadcrumb links */}
                <Link to={paths.public.student_courses} style={{ textDecoration: 'none' }}>
                  <Typography variant="subtitle2" color="textSecondary">
                    / My Learning
                  </Typography>
                </Link>
                <Link to={paths.public.course_view(courseTitle)} style={{ textDecoration: 'none' }}>
                  <Typography variant="subtitle2" color="textSecondary">
                    / Course Details
                  </Typography>
                </Link>
              </Stack>

              <Box mb={2}>
                <Typography fontSize={24} fontWeight={700}>
                  {academycontentDetails?.content?.main_content?.title ||
                    academycontentDetails?.content?.title}
                </Typography>
              </Box>

              <Stack mt={2} mr={2}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Tabs
                    className="content-tab"
                    value={activeTab}
                    onChange={(e, newValue) => setActiveTab(newValue)}
                    sx={{
                      '& .MuiTabs-indicator': { backgroundColor: '#1A447B' },
                    }}
                  >
                    {TABS.map((tab) => (
                      <Tab
                        key={tab.value}
                        value={tab.value}
                        label={tab.label}
                        sx={{
                          '&.Mui-selected': { color: '#1A447B' },
                          textTransform: 'none',
                        }}
                      />
                    ))}
                  </Tabs>

                  <Box display="flex" alignItems="center" gap={1}>
                    {/* Previous Button */}
                    <Button
                      variant="outlined"
                      onClick={handlePrevious}
                      disabled={currentContentIndex <= 0 && currentSubContentIndex <= 0}
                      sx={{
                        color:
                          currentContentIndex <= 0 && currentSubContentIndex <= 0
                            ? '#ACACAC'
                            : '#121212', // Gray if first content, black otherwise
                        borderColor: '#ACACAC',
                        textTransform: 'none',
                        borderRadius: '24px',
                        padding: '3px 10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '129px',
                        height: '44px',
                        overflow: 'hidden',
                        position: 'relative',
                        '&.Mui-disabled': {
                          color: '#ACACAC', // Gray when disabled
                          borderColor: '#ACACAC', // Optional: Gray border when disabled
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.7 }}>
                        <SkipPreviousIcon
                          fontSize="small"
                          sx={{
                            color:
                              currentContentIndex <= 0 && currentSubContentIndex <= 0
                                ? '#ACACAC'
                                : '#121212', // Gray if first content, black otherwise
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 400,
                            fontSize: '12px',
                            color:
                              currentContentIndex <= 0 && currentSubContentIndex <= 0
                                ? '#ACACAC'
                                : '#121212', // Gray if first content, black otherwise
                          }}
                        >
                          Previous
                        </Typography>
                      </Box>

                      {/* Auto Scrolling Text on Hover Only */}
                      <Box
                        sx={{
                          width: '100%',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          position: 'relative',
                          mb: -0.5,
                        }}
                      >
                        <m.div
                          style={{ display: 'inline-block' }}
                          initial={{ x: 0 }}
                          whileHover={{ x: '-100%' }}
                          transition={{
                            duration: 4,
                            ease: 'linear',
                          }}
                        >
                          <Typography
                            sx={{
                              color:
                                currentContentIndex <= 0 && currentSubContentIndex <= 0
                                  ? '#ACACAC'
                                  : '#121212', // Gray if first content, black otherwise
                              fontWeight: 500,
                              fontSize: '14px',
                            }}
                          >
                            {getPreviousContentTitle()}
                          </Typography>
                        </m.div>
                      </Box>
                    </Button>

                    {/* Next Button */}
                    <Button
                      variant="outlined"
                      onClick={handleNext}
                      disabled={
                        currentContentIndex === sortedContents.length - 1 &&
                        currentSubContentIndex ===
                          (sortedContents[currentContentIndex]?.subContents?.length - 1 || -1)
                      }
                      sx={{
                        color:
                          currentContentIndex === sortedContents.length - 1 &&
                          currentSubContentIndex ===
                            (sortedContents[currentContentIndex]?.subContents?.length - 1 || -1)
                            ? '#ACACAC' // Gray if last content
                            : '#121212', // Black otherwise
                        borderColor: '#ACACAC',
                        textTransform: 'none',
                        borderRadius: '24px',
                        padding: '3px 10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '129px',
                        height: '44px',
                        overflow: 'hidden',
                        position: 'relative',
                        '&.Mui-disabled': {
                          color: '#ACACAC', // Gray when disabled
                          borderColor: '#ACACAC', // Optional: Gray border when disabled
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.7 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 400,
                            fontSize: '12px',
                            color:
                              currentContentIndex === sortedContents.length - 1 &&
                              currentSubContentIndex ===
                                (sortedContents[currentContentIndex]?.subContents?.length - 1 || -1)
                                ? '#ACACAC' // Gray if last content
                                : '#121212', // Black otherwise
                          }}
                        >
                          Next
                        </Typography>
                        <SkipNextIcon
                          sx={{
                            color:
                              currentContentIndex === sortedContents.length - 1 &&
                              currentSubContentIndex ===
                                (sortedContents[currentContentIndex]?.subContents?.length - 1 || -1)
                                ? '#ACACAC' // Gray if last content
                                : '#121212', // Black otherwise
                          }}
                          fontSize="small"
                        />
                      </Box>

                      {/* Auto Scrolling Text on Hover Only */}
                      <Box
                        sx={{
                          width: '100%',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          position: 'relative',
                          mb: -0.5,
                        }}
                      >
                        <m.div
                          style={{ display: 'inline-block' }}
                          initial={{ x: 0 }}
                          whileHover={{ x: '-100%' }}
                          transition={{
                            duration: 4,
                            ease: 'linear',
                          }}
                        >
                          <Typography
                            sx={{
                              color:
                                currentContentIndex === sortedContents.length - 1 &&
                                currentSubContentIndex ===
                                  // eslint-disable-next-line no-unsafe-optional-chaining
                                  (sortedContents[currentContentIndex]?.subContents?.length - 1 ||
                                    -1)
                                  ? '#ACACAC' // Gray if last content
                                  : '#121212', // Black otherwise
                              fontWeight: 500,
                              fontSize: '14px',
                            }}
                          >
                            {getNextContentTitle()}
                          </Typography>
                        </m.div>
                      </Box>
                    </Button>
                  </Box>
                </Box>

                {academycontentDetails?.content?.is_sub_content && (
                  <Box display="flex" alignItems="center" px={2} my={2} gap={1}>
                    <CardMedia component="img" image={BookImage} sx={{ width: 20, height: 20 }} />
                    <Typography fontWeight="bold">
                      Subcontent: {academycontentDetails?.content?.title}
                    </Typography>
                  </Box>
                )}

                <TabContent activeTab={activeTab} studentCourses={studentCourses} />
              </Stack>
            </>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}

AcademyContentView.propTypes = {
  minimal: PropType.bool,
};
