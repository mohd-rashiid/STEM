import PropType from 'prop-types';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router';
import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import {
  Box,
  Tab,
  Grid,
  Card,
  Tabs,
  Stack,
  alpha,
  Button,
  Container,
  Typography,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getAllContents, getContentDetails } from 'src/server/api/content';

import TabContent from './TabContent';

export default function SessionView({ minimal }) {
  const dispatch = useDispatch();
  const params = useParams();
  const theme = useTheme();

  const { contentDetails, contents } = useSelector((state) => ({
    contentDetails: state.content.contentDetails,
    contents: state.content.contents,
  }));

  const [activeTab, setActiveTab] = useState('video');

  useEffect(() => {
    const credentials = {
      contentId: params?.id,
      dispatch,
    };
    dispatch(getContentDetails(credentials));
  }, [dispatch, params?.id]);

  useEffect(() => {
    if (contentDetails && contentDetails?.course?._id) {
      const credentials = {
        page: 1,
        search: '',
        limit: 10,
        courseId: contentDetails?.course?._id,
        dispatch,
      };
      dispatch(getAllContents(credentials));
    }
  }, [dispatch, contentDetails]);

  const filteredContents = contents?.contents?.filter((item) => item?._id !== contentDetails?._id);

  const TABS = [
    { value: 'video', label: 'Video' },
    {
      value: 'document',
      label: 'Document',
    },
    {
      value: 'training',
      label: 'Training Material',
    },
  ];

  return (
    <>
      {/* <Container maxWidth={settings.themeStretch ? false : 'lg'}> */}
      <Container maxWidth="xl">
        {/* {!minimal && (
          <CustomBreadcrumbs
            heading="Course Details"
            links={[
              {
                name: 'Dashboard',
                href: paths.dashboard.root,
              },

              {
                name: 'Courses',
                href: paths.dashboard.course,
              },
              {
                name: 'Course View',
                href: paths.dashboard.course_view(1),
              },
              {
                name: 'Session View',
              },
            ]}
            action=""
            sx={{
              mb: { xs: 3, md: 5 },
            }}
          />
        )} */}
        <Grid container >
          <Grid md="9">
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography fontSize={24} fontWeight={700}>
                {contentDetails?.title}
              </Typography>
              <Button
                size="small"
                sx={{
                  border: '1px solid #919EAB52',
                  p: '8px',
                  fontWeight: 500,
                  fontSize: '13px',
                  mr: 4,
                  '&:hover': {
                    backgroundColor: '#00A76F29',
                    color: '#00A76F',
                    border: 'none',
                  },
                }}
              >
                Mark as completed
              </Button>
            </Box>
            <Typography fontSize={15} fontWeight={400} color="#637381" pt="8px" width="90%">
              {contentDetails?.description}
            </Typography>
            <Stack mt="20px" mr={2}>
              <Tabs
                value={activeTab}
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{
                  boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
                }}
              >
                {TABS?.map((tab) => (
                  <Tab
                    key={tab.value}
                    value={tab.value}
                    label={tab.label}
                  />
                ))}
              </Tabs>
              <TabContent activeTab={activeTab} />
            </Stack>
          </Grid>

          <Grid md="3">
            {/* <Card sx={{ mr: '24px', mb: '24px', minHeight: '92px' }}> */}
            {filteredContents?.map((item, key) => (
              <Link
                key={key}
                to={paths?.dashboard?.session_view(item?._id)}
                style={{ textDecoration: 'none' }}
              >
                <Card sx={{mb:2}}>
                  <Box display="flex" justifyContent="space-between" mx="24px" mt="24px">
                    <Typography
                      fontWeight={600}
                      fontSize={14}
                      display="flex"
                      flexDirection="column"
                    >
                      {item?.title}
                      <Stack direction="row" spacing={0} my="12px">
                        {item?.pdf_url && <TextSnippetIcon sx={{ color: '#795192' }} />}
                        {item?.video_url && <PlayCircleIcon sx={{ color: '#795192' }} />}
                      </Stack>
                    </Typography>
                  </Box>
                </Card>
              </Link>
            ))}
          </Grid>

        </Grid>
      </Container>
    </>
  );
}

SessionView.propTypes = {
  minimal: PropType.bool,
};
