import PropType from 'prop-types';
import parse from 'html-react-parser';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router';
import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import {
  Box,
  Tab,
  Grid,
  Card,
  Tabs,
  Stack,
  alpha,
  Container,
  Typography,
  Pagination,
  IconButton,
  CardMedia,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import BookImage from 'src/assets/other/book_open.png';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  getAcademyContentDetails,
  getAcademyContentsByCourse,
  getAcademyCourseContentDetails,
  getAcademyCourseContents,
} from 'src/server/api/content';

import Scrollbar from 'src/components/scrollbar';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import DashboardLoading from 'src/components/loading/DashboardLoading';

import TabContent from '../School/SessionView/TabContent';

export default function AcademyContentView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const theme = useTheme();
  const settings = useSettingsContext();

  const { academycontentDetails, loading, AcademyContents } = useSelector((state) => ({
    academycontentDetails: state.content.academycontentDetails,
    AcademyContents: state.content.AcademyContents,
    loading: state.content.loading,
  }));

  const courseDetails = academycontentDetails?.content?.course;
  const [pageContent, setPageContent] = useState(1);
  const totalContent = AcademyContents?.total;                    
  const totalClassCount = Math.ceil(totalContent / 10);
  const [activeTab, setActiveTab] = useState('video');
  const [expanded, setExpanded] = useState({});

  console.log('academycontentDetails', academycontentDetails);

  useEffect(() => {
    dispatch(getAcademyCourseContentDetails({ contentId: params?.id, dispatch }));
  }, [dispatch, params?.id]);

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
  if (academycontentDetails?.content?.pdf_url) TABS.push({ value: 'document', label: 'Document' });
  if (academycontentDetails?.content?.training_pdf_url)
    TABS.push({ value: 'training', label: 'Training Material' });

  const toggleDescription = (key) => {
    setExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  console.log('AcademyContents', AcademyContents?.contents);

  return (
    <>
      {loading ? (
        <DashboardLoading />
      ) : (
        <Container maxWidth="xl" sx={{ mt: 4, mb: 10 }}>
          <MetaHelmet title="Content" />
          
          <Grid container spacing={3}>
            <Grid item md={3}>
              <Box>
                <Typography variant="subtitle1" mb={2} fontSize={20}>
                  {courseDetails?.title}
                </Typography>
                <Typography fontWeight="bold" sx={{ color: '#989898' }}>
                  Contents ({AcademyContents?.total})
                </Typography>
              </Box>
              <Scrollbar sx={{ maxHeight: '700px' }}>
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
              </Scrollbar>
              {AcademyContents?.total > 10 && (
                <Stack>
                  <Pagination
                    onChange={(e, value) => setPageContent(value)}
                    count={totalClassCount}
                    page={pageContent}
                    sx={{ mt: 2, [`& .MuiPagination-ul`]: { justifyContent: 'center' } }}
                  />
                </Stack>
              )}
            </Grid>

            <Grid item md={9}>
              <Box display="flex" flexDirection="column" mb={2}>
                {/* Image and Subcontent in a Row */}
                <Typography fontSize={24} fontWeight={700} mt={1}>
                  {academycontentDetails?.content?.main_content?.title}
                </Typography>                              
                <Box display="flex" alignItems="center" gap={1}>
                  <CardMedia
                    component="img"
                    image={BookImage}
                    alt="Book Image"
                    sx={{ width: 25, height: 25 }} // Adjust size as needed
                  />
                <Typography fontSize={24} mt={2}fontWeight={400}>
                    Subcontent : {academycontentDetails?.content?.title}
                  </Typography>
                </Box>

                {/* Main Content Title Below */}
                
              </Box>
              <Stack mt={2} mr={2}>
                <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                  {TABS.map((tab) => (
                    <Tab key={tab.value} value={tab.value} label={tab.label} />
                  ))}
                </Tabs>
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
