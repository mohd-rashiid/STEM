import PropType from 'prop-types';
// import parse from 'html-react-parser';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import HomeIcon from '@mui/icons-material/Home';
// import { useTheme } from '@emotion/react';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import {
  Box,
  Tab,
  Grid,
  Tabs,
  Stack,
  Button,
  Container,
  CardMedia,
  Typography,
  IconButton,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import BookImage from 'src/assets/other/book_open.png';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  getAcademyCourseContents,
  getallContentsWithsubcontents,
  getAcademyCourseContentDetails,
} from 'src/server/api/content';

// import Scrollbar from 'src/components/scrollbar';
// import { useSettingsContext } from 'src/components/settings';
import { getStudentCourses } from 'src/server/api/student';

// import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import CourseContentsCard from 'src/sections/lms/courses/SinglViewContentCard';

import TabContent from '../School/SessionView/TabContent';

export default function AcademyContentView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const navigate = useNavigate();
  // const theme = useTheme();
  // const settings = useSettingsContext();

  const { academycontentDetails, loading, academyContents, academyContentsAll, studentCourses } =
    useSelector((state) => ({
      academycontentDetails: state.content.academycontentDetails,
      academyContents: state.content.academyContents,
      academyContentsAll: state.content.academyContentsAll,
      loading: state.content.loading,
      studentCourses: state.student.studentCourses,
    }));
  console.log('studentCourses', studentCourses);

  const courseDetails = academycontentDetails?.content?.course;
  const courseTitle = academycontentDetails?.content?.course?.title.replace(/\s+/g, '-');
  const [pageContent, setPageContent] = useState(1);
  const totalContent = academyContents?.total;
  const totalClassCount = Math.ceil(totalContent / 10);
  const [activeTab, setActiveTab] = useState('video');
  // const [expanded, setExpanded] = useState({});

  useEffect(() => {
    // const filterData = {
    //   search,
    // };
    const filterData = {
      course: courseDetails?._id,
    };

    const credentials = {
      search: '',
      page: '',
      limit: '',
      state: { filterData },
    };

    dispatch(getStudentCourses(credentials));
  }, [courseDetails?._id, dispatch]);

  useEffect(() => {
    dispatch(getAcademyCourseContentDetails({ contentId: params?.id, dispatch }));
  }, [dispatch, params?.id]);

  useEffect(() => {
    if (courseDetails?._id) {
      const credentials = {
        courseId: courseDetails?._id,
        dispatch,
      };
      dispatch(getallContentsWithsubcontents(credentials));
    }
  }, [courseDetails?._id, dispatch]);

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

  const TABS = [];
  if (academycontentDetails?.content?.video_url) TABS.push({ value: 'video', label: 'Video' });
  if (academycontentDetails?.content?.pdf_url)
    TABS.push({ value: 'document', label: 'Support Materials' });
  // if (academycontentDetails?.content?.training_pdf_url)
  //   TABS.push({ value: 'training', label: 'Training Material' });
  // const toggleDescription = (key) => {
  //   setExpanded((prev) => ({
  //     ...prev,
  //     [key]: !prev[key],
  //   }));
  // };
  TABS.push({ value: 'activity sheet', label: 'Activity Sheet' });

  return (
    <>
      {loading ? (
        <DashboardLoading />
      ) : (
        <Container maxWidth="xl" sx={{ borderTop: '1px solid  #D3D3D3' }}>
          <MetaHelmet title="Content" />

          <Grid container spacing={3} pt={3}>
            <Grid item md={3} sx={{ borderRight: '1px solid  #D3D3D3' }}>
              {/* <Box>
                <Typography variant="subtitle1" mb={2} fontSize={20}>
                  {courseDetails?.title}
                </Typography>
                <Typography fontWeight="bold" sx={{ color: '#989898' }}>
                  Contents ({AcademyContents?.total})
                </Typography>
              </Box> */}
              {/* <Scrollbar sx={{ maxHeight: '700px' }}>
                {AcademyContents?.contents?.map((item, key) => (
                  <Box key={key}>
                    <Card sx={{ borderRadius: 0, p: 2, cursor: 'pointer' }}>
                      <Link
                        key={key}
                        to={paths.auth.course_content_view(item?.mainContent?._id)}
                        style={{ textDecoration: 'none' }}
                      >
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                          <Typography fontWeight={600} fontSize={14}>
                            {`${(pageContent - 1) * 10 + key + 1}. ${item?.mainContent?.title}`}
                          </Typography>
                          {item?.subContents?.length > 0 && (
                            <IconButton onClick={() => toggleDescription(key)}>
                              {expanded[key] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                            </IconButton>
                          )}
                        </Box>
                      </Link>

                      {expanded[key] && (
                        <Box pl={4} pt={2}>
                          {item?.subContents?.map((subItem, subKey) => (
                            <Link
                              key={subKey}
                              to={paths.auth.course_content_view(subItem?._id)}
                              style={{ textDecoration: 'none' }}
                            >
                              <Box>
                                <Typography sx={{ color: 'black', mb: 2 }} fontSize={14}>
                                  {subItem?.title}
                                </Typography>
                              </Box>
                            </Link>
                          ))}
                        </Box>
                      )}
                    </Card>
                  </Box>
                ))}
              </Scrollbar> */}
              {/* {AcademyContents?.total > 10 && (
                <Stack>
                  <Pagination
                    onChange={(e, value) => setPageContent(value)}
                    count={totalClassCount}
                    page={pageContent}
                    sx={{ mt: 2, [`& .MuiPagination-ul`]: { justifyContent: 'center' } }}
                  />
                </Stack>
              )} */}
              <CourseContentsCard
                studentCourses={studentCourses}
                setPageContent={setPageContent}
                count={totalClassCount}
                page={pageContent}
                courseDetails={courseDetails}
                academyContents={academyContentsAll}
                paths={paths}
              />
            </Grid>

            <Grid item md={9}>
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
                {/* Image and Subcontent in a Row */}
                <Typography fontSize={24} fontWeight={700} mt={1}>
                  {academycontentDetails?.content?.main_content
                    ? academycontentDetails?.content?.main_content?.title
                    : academycontentDetails?.content?.title}
                </Typography>

                {/* Main Content Title Below */}
              </Box>

              <Stack mt={2} mr={2} display="flex" flexDirection="column">
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Tabs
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

                  {/* Previous and Next Buttons */}
                  <Box display="flex" alignItems="center" gap={1}>
                    <Button
                      variant="outlined"
                      sx={{
                        color: '#12121299',
                        borderColor: '#ACACAC',
                        textTransform: 'none',
                        borderRadius: '4px',
                        padding: '3px 10px',
                        display: 'flex',
                        width: '129px',
                        height: '44px',
                        flexDirection: 'column',
                        alignItems: 'center', // Center icon and text
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.7 }}>
                        <SkipPreviousIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 400, fontSize: '12px', mt: 0.3 }}
                        >
                          Previous
                        </Typography>
                      </Box>

                      <Typography sx={{ color: '#12121299', fontWeight: 500, fontSize: '14px' }}>
                        Sample Demo
                      </Typography>
                    </Button>

                    <Button
                      variant="outlined"
                      sx={{
                        color: '#121212',
                        borderColor: '#ACACAC',
                        textTransform: 'none',
                        borderRadius: '4px',
                        padding: '3px 10px',
                        display: 'flex',
                        width: '129px',
                        height: '44px',
                        flexDirection: 'column',
                        alignItems: 'center',
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.7, color: '#121212' }}>
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 400, fontSize: '12px', mt: 0.3 }}
                        >
                          Next
                        </Typography>
                        <SkipNextIcon fontSize="small" />
                      </Box>

                      <Typography sx={{ color: '#121212', fontWeight: 500, fontSize: '14px' }}>
                        Sample Demo
                      </Typography>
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
                <TabContent activeTab={activeTab} />
              </Stack>
            </Grid>
          </Grid>
        </Container>
      )}
    </>
  );
}

AcademyContentView.propTypes = {
  minimal: PropType.bool,
};
