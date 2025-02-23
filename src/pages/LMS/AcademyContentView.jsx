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
  const [currentSubContentIndex, setCurrentSubContentIndex] = useState(0); // Track sub-content index

  useEffect(() => {
    if (academyContents?.contents?.length > 0 && !contentId) {
      setContentId(academyContents.contents[0]._id);
    }
  }, [academyContents, contentId]);

  useEffect(() => {
    const filterData = {
      course: params?.id,
    };

    const credentials = {
      search: '',
      page: '',
      limit: '',
      state: { filterData },
    };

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
  }, [dispatch, academycontentDetails, params?.id, pageContent]);

  useEffect(() => {
    if (contentId) {
      dispatch(getAcademyCourseContentDetails({ contentId, dispatch }));
    }
  }, [dispatch, contentId]);

  useEffect(() => {
    if (params?.id) {
      const credentials = {
        courseId: params?.id,
        dispatch,
      };
      dispatch(getallContentsWithsubcontents(credentials));
    }
  }, [params?.id, dispatch]);

  useEffect(() => {
    if (academycontentDetails?.content?.video_url) setActiveTab('video');
    else if (
      academycontentDetails?.content?.pdf_url ||
      academycontentDetails?.content?.training_pdf_url
    )
      setActiveTab('document');
  }, [academycontentDetails]);

  useEffect(() => {
    if (courseDetails?._id) {
      dispatch(
        getAcademyCourseContents({
          page: pageContent,
          search: '',
          limit: 10,
          courseId: courseDetails?._id,
          dispatch,
        })
      );
    }
  }, [dispatch, academycontentDetails, courseDetails?._id, pageContent]);

  useEffect(() => {
    if (academyContentsAll?.contents) {
      setSortedContents(academyContentsAll.contents);

      const currentIndex = academyContentsAll?.contents?.findIndex(
        (content) => content?.mainContent?._id === params?.id
      );
      setCurrentContentIndex(currentIndex);
    }
  }, [academyContentsAll, params?.id]);

  const handleNext = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    // Check if there are sub-contents and if the current sub-content index is within bounds
    if (subContents.length > 0 && currentSubContentIndex < subContents.length - 1) {
      // Move to the next sub-content
      setCurrentSubContentIndex((prev) => prev + 1);
      setContentId(subContents[currentSubContentIndex + 1]._id);
    } else {
      // Move to the next main content
      // eslint-disable-next-line no-lonely-if
      if (currentContentIndex < sortedContents.length - 1) {
        const nextContent = sortedContents[currentContentIndex + 1];
        setCurrentContentIndex((prev) => prev + 1);
        setContentId(nextContent?.mainContent?._id);
        setCurrentSubContentIndex(0); // Reset sub-content index
      }
    }
  };

  const handlePrevious = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    // Check if there are sub-contents and if the current sub-content index is within bounds
    if (subContents.length > 0 && currentSubContentIndex > 0) {
      // Move to the previous sub-content
      setCurrentSubContentIndex((prev) => prev - 1);
      setContentId(subContents[currentSubContentIndex - 1]._id);
    } else {
      // Move to the previous main content
      // eslint-disable-next-line no-lonely-if
      if (currentContentIndex > 0) {
        const previousContent = sortedContents[currentContentIndex - 1];
        setCurrentContentIndex((prev) => prev - 1);
        setContentId(previousContent?.mainContent?._id);
        // eslint-disable-next-line no-unsafe-optional-chaining
        setCurrentSubContentIndex(previousContent?.subContents?.length - 1 || 0); // Reset sub-content index
      }
    }
  };

  const handleContentClick = (Id) => {
    setContentId(Id);
    setCurrentSubContentIndex(0); // Reset sub-content index when a new content is clicked
  };

  const getNextContentTitle = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    // If there are sub-contents and the current sub-content index is within bounds
    if (subContents.length > 0 && currentSubContentIndex < subContents.length - 1) {
      return subContents[currentSubContentIndex + 1]?.title;
    }

    // If there are no sub-contents or we're at the last sub-content, show the next main content title
    if (currentContentIndex < sortedContents.length - 1) {
      return sortedContents[currentContentIndex + 1]?.mainContent?.title;
    }

    // If there's no next content, return an empty string
    return '';
  };

  // Helper function to get the previous content title
  const getPreviousContentTitle = () => {
    const currentContent = sortedContents[currentContentIndex];
    const subContents = currentContent?.subContents || [];

    // If there are sub-contents and the current sub-content index is within bounds
    if (subContents.length > 0 && currentSubContentIndex > 0) {
      return subContents[currentSubContentIndex - 1]?.title;
    }

    // If there are no sub-contents or we're at the first sub-content, show the previous main content title
    if (currentContentIndex > 0) {
      return sortedContents[currentContentIndex - 1]?.mainContent?.title;
    }

    // If there's no previous content, return an empty string
    return '';
  };

  const TABS = [];
  if (academycontentDetails?.content?.video_url) TABS.push({ value: 'video', label: 'Video' });
  if (academycontentDetails?.content?.pdf_url)
    TABS.push({ value: 'document', label: 'Support Materials' });
  TABS.push({ value: 'activity sheet', label: 'Activity Sheet' });
  return (
    <Box sx={{ borderTop: '1px solid  #D3D3D3' }}>
      <MetaHelmet title="Content" />

      <Grid container spacing={3} pt={3}>
        <Grid item md={3} sx={{ borderRight: '1px solid  #D3D3D3' }}>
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
              <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                <IconButton onClick={() => navigate(paths.public.academy_landing)}>
                  <HomeIcon fontSize="small" sx={{ color: '#989898' }} />
                </IconButton>
                <Link
                  to={paths.public.student_courses}
                  style={{ textDecoration: 'none', color: '#989898', fontWeight: 'bold' }}
                >
                  <Typography variant="subtitle2" color="text.secondary">
                    <Typography component="span" variant="subtitle2" color="text.secondary" pr={1}>
                      /
                    </Typography>{' '}
                    My Learning
                  </Typography>
                </Link>
                <Link
                  to={paths.public.course_view(courseTitle)}
                  style={{ textDecoration: 'none', color: '#989898', fontWeight: 'bold' }}
                >
                  <Typography variant="subtitle2" color="text.secondary">
                    <Typography component="span" variant="subtitle2" color="text.secondary" pr={1}>
                      /
                    </Typography>{' '}
                    Course Details
                  </Typography>
                </Link>
              </Stack>
              <Box display="flex" flexDirection="column" mb={2}>
                <Typography fontSize={24} fontWeight={700} mt={1}>
                  {academycontentDetails?.content?.main_content
                    ? academycontentDetails?.content?.main_content?.title
                    : academycontentDetails?.content?.title}
                </Typography>
              </Box>

              <Stack mt={2} mr={2} display="flex" flexDirection="column">
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Tabs
                    className="content-tab"
                    value={activeTab}
                    onChange={(e, newValue) => setActiveTab(newValue)}
                    sx={{
                      px: 2,
                      display: 'inline-block',
                      '& .MuiTabs-indicator': {
                        backgroundColor: '#1A447B',
                        height: '2px',
                      },
                    }}
                  >
                    {TABS.map((tab) => (
                      <Tab
                        key={tab.value}
                        value={tab.value}
                        label={tab.label}
                        sx={{
                          '&.Mui-selected': {
                            color: '#1A447B',
                          },
                          textTransform: 'none',
                          fontSize: '14px',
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
                        color: '#12121299',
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
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.7 }}>
                        <SkipPreviousIcon fontSize="small" />
                        <Typography variant="body2" sx={{ fontWeight: 400, fontSize: '12px' }}>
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
                              color: '#12121299',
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
                        currentContentIndex >= sortedContents.length - 1 &&
                        currentSubContentIndex >=
                          // eslint-disable-next-line no-unsafe-optional-chaining
                          (sortedContents[currentContentIndex]?.subContents?.length - 1 || 0)
                      }
                      sx={{
                        color: '#12121299',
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
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.7 }}>
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 400, color: '#121212', fontSize: '12px' }}
                        >
                          Next
                        </Typography>
                        <SkipNextIcon sx={{ color: '#121212' }} fontSize="small" />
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
                              color: '#121212',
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
                  <Box display="flex" alignItems="center" px={2} mb={3} mt={1} gap={1}>
                    <CardMedia
                      component="img"
                      image={BookImage}
                      alt="Book Image"
                      sx={{ width: 20, height: 20, mt: '15px' }}
                    />
                    <Typography fontSize={15} mt={2} fontWeight="bold">
                      Subcontent : {academycontentDetails?.content?.title}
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
