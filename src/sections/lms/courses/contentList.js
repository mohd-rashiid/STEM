import PropType from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import parse from 'html-react-parser';
import React, { useState } from 'react';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';

import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import {
  Box,
  Card,
  Grid,
  Link,
  Stack,
  Button,
  Container,
  Typography,
  Pagination,
  paginationClasses,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles, useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';

import EmptyContent from 'src/components/empty-content';

import PreviewModal from './PreviewModal';

const ContentList = ({
  sessionData,
  schoolCourseData,
  isStudent,
  isEnrolled,
  page,
  setPage,
  total,
  courseDetails,
  previewContents,
}) => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { token } = useGetToken(TOKEN_PREFIX);
  const { role } = useGetRoles();

  const [showAll, setShowAll] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentVideoUrl(null);
  };

  const checkUserLogged = () => {
    if (!token && role !== 'student') {
      enqueueSnackbar('To access the course material, kindly log in', {
        variant: 'info',
        autoHideDuration: 5000,
      });
      return false;
    }
    return true;
  };

  const handleContentViewClick = (id) => {
    console.log('id',id);
    
    if (!isEnrolled) {
      enqueueSnackbar('You need to enroll in the course to access this content.', {
        variant: 'info',
        autoHideDuration: 5000,
      });
      return;
    }
    const logged = checkUserLogged();
    if (logged || isEnrolled) {
      navigate(paths.public.course_content_view(courseDetails?._id));
    }
  };

  const contentToShow = showAll ? sessionData?.contents : sessionData?.contents?.slice(0, 3);

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 4, md: 6 }, mt: { xs: 3, md: 5 } }}>
      <Typography fontSize={{ xs: 16, sm: 17, md: 18 }} fontWeight={700} color="#212B36" mb={2}>
        Course content
      </Typography>

      {sessionData?.total <= 0 ? (
        <EmptyContent filled title="No Data" sx={{ py: 10 }} />
      ) : (
        <Stack
          sx={{
            borderRadius: '12px',
            backgroundColor: '#EBF1FA',
            px: { xs: 2  },
            py: { xs: 2 },
            mb: 4,
          }}
        >
          <Grid container spacing={2}>
            {contentToShow?.map((item, key) => (
              <Grid item xs={12} key={key}>
                <Card
                  onClick={() => handleContentViewClick(courseDetails?._id)}
                  sx={{
                    borderRadius: 0,
                    minHeight: 120,
                    px: { xs: 2},
                    py: { xs: 2},
                    width: '100%',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
                    transition: '0.3s',
                    '&:hover': {
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    },
                    cursor: 'pointer',
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    mb={1.5}
                  >
                    <Typography fontWeight={600} fontSize={{ xs: 14, sm: 15, md: 16 }}>
                      {item?.title}
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      {item?.is_pdf && (
                        <TextSnippetIcon fontSize="small" sx={{ color: '#00008B' }} />
                      )}
                      {item?.is_youtube && (
                        <PlayCircleIcon fontSize="small" sx={{ color: '#00008B' }} />
                      )}
                    </Stack>
                  </Box>

                  <Typography fontSize={13} fontWeight={400} color="#637381">
                    {parse(item?.description)}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>

          {sessionData?.contents?.length > 3 && !showAll && (
            <Button
              fullWidth
              variant="outlined"
              sx={{ mt: 2, p: 1, color: '#1A447B' }}
              onClick={() => setShowAll(true)}
            >
              View All
            </Button>
          )}

          {previewContents?.contents?.length > 0 && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                mt: { xs: 2, sm: 2.5 },
              }}
            >
              <Link
                variant="body2"
                sx={{
                  textDecoration: 'underline',
                  color: '#637381',
                  cursor: 'pointer',
                  fontSize: { xs: 13.5, sm: 14 },
                }}
                onClick={() => handleVideoClick(previewContents?.contents[0]?.video_url)}
              >
                Preview Course
              </Link>
            </Box>
          )}
        </Stack>
      )}

      {sessionData?.total > 10 && (
        <Pagination
          onChange={(e, value) => setPage(value)}
          count={total}
          defaultValue={page}
          sx={{
            mt: 4,
            [`& .${paginationClasses.ul}`]: {
              justifyContent: 'center',
            },
          }}
        />
      )}

      <PreviewModal
        title={courseDetails?.title}
        open={openModal}
        videoUrl={currentVideoUrl}
        handleVideoClick={handleVideoClick}
        onClose={handleCloseModal}
        previewContents={previewContents}
      />
    </Container>
  );
};

export default ContentList;

ContentList.propTypes = {
  sessionData: PropType.any,
  schoolCourseData: PropType.any,
  isStudent: PropType.bool,
  page: PropType.any,
  setPage: PropType.any,
  total: PropType.any,
  courseDetails: PropType.any,
  previewContents: PropType.any,
  isEnrolled: PropType.any,
};
