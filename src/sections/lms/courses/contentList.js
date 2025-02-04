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
  // const [openPreview, setOpenPreview] = useState(false);

  // const handleOpenPreview = () => setOpenPreview(true);
  // const handleClosePreview = () => setOpenPreview(false);

  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);


  
  const handleVideoClick = (videoUrl) => {
    if (!isEnrolled) {
      enqueueSnackbar('You need to enroll in the course to access this content.', {
        variant: 'info',
        autoHideDuration: 5000,
      });
      return;
    }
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
    console.log('id', id);
    if (!isEnrolled) {
      enqueueSnackbar('You need to enroll in the course to access this content.', {
        variant: 'info',
        autoHideDuration: 5000,
      });
      return;
    }
    const logged = checkUserLogged();
    if (logged || isEnrolled) {
      navigate(paths.auth.course_content_view(id));
    }
  };

  const contentToShow = showAll ? sessionData?.contents : sessionData?.contents?.slice(0, 3);

  return (
    <>
      <Typography fontSize={18} fontWeight={700} color="#212B36" pt="32px">
        Course content
      </Typography>

      {sessionData?.total <= 0 && <EmptyContent filled title="No Data" sx={{ py: 10 }} />}

      <Stack sx={{ borderRadius: '12px', backgroundColor: '#EBF1FA', p: 3, mb: 2, mt: '32px' }}>
        <Grid container spacing={1}>
          {contentToShow?.map((item, key) => (
            <Grid key={key} md={12} mb={2}>
              <Card sx={{ borderRadius: '0', minHeight: '92px', width: '100%' }}>
                <Box display="flex" justifyContent="space-between" mx="24px" mt="24px">
                  <Stack>
                    <Typography
                      fontWeight={600}
                      fontSize={16}
                      display="flex"
                      flexDirection="column"
                    >
                      {item?.mainContent?.title}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Button
                      onClick={() => handleContentViewClick(item?.mainContent?._id)}
                      state={{ schoolCourseId: schoolCourseData?._id }}
                      size="medium"
                      sx={{
                        px: 1,
                        py: 0.5,
                      }}
                    >
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        {((item?.mainContent?.pdf_url && item?.mainContent?.pdf_url?.length > 0) ||
                          (item?.mainContent?.training_pdf_url &&
                            item?.mainContent?.training_pdf_url > 0)) && (
                          <TextSnippetIcon fontSize="small" sx={{ color: '#00008B' }} />
                        )}
                        {(item?.mainContent?.video_url ||
                          item?.mainContent?.video_url?.length > 0) && (
                          <PlayCircleIcon
                            fontSize="small"
                            sx={{ color: '#00008B', marginLeft: '10px' }}
                          />
                        )}
                      </Stack>
                    </Button>
                  </Stack>
                </Box>
                <Typography fontSize={13} fontFamily={400} color="#637381" px="24px" py="12px">
                  {parse(item?.mainContent?.description)}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {sessionData?.contents?.length > 3 && !showAll && (
          <Button
            fullWidth
            variant="outlined"
            sx={{ mt: '5px', p: 1 }}
            onClick={() => setShowAll(true)}
          >
            View All
          </Button>
        )}
        {previewContents?.contents?.length > 0 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 2 }}>
            <Link
              variant="body-2"
              sx={{ textDecoration: 'underline', color: '#637381', cursor: 'pointer' }}
              onClick={() => handleVideoClick(previewContents?.contents[0]?.video_url)}
            >
              Preview Course
            </Link>
          </Box>
        )}
      </Stack>

      {sessionData?.total > 10 && (
        <Pagination
          onChange={(e, value) => setPage(value)}
          count={total}
          defaultValue={page}
          sx={{
            mt: 8,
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
        onClose={handleCloseModal}
        previewContents={previewContents}
      />
      {/* <CoursePreviewModal
        open={openPreview}
        handleClose={handleClosePreview}
        // previews={sessionData?.contents.map(item => item.title)||[]}
      /> */}
    </>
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
