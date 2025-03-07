import { useState, useEffect } from 'react'; // Import useEffect
import PropType from 'prop-types';
import { pdfjs } from 'react-pdf';
import parse from 'html-react-parser';
import '@react-pdf-viewer/core/lib/styles/index.css';
import { useDispatch, useSelector } from 'react-redux';
import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';

import { Box, Stack, Button, Divider, Container, Typography } from '@mui/material';

import { createCompletedStudentCourseContent } from 'src/server/api/student';

import Scrollbar from 'src/components/scrollbar';
import EmptyContent from 'src/components/empty-content/empty-content';

import Youtube from './youtube';

export default function TabContent({
  activeTab,
  studentCourses,
  handleNext,
  getTitle,
  academyContentsAll,
  isMaincontentVideo,
}) {
  const dispatch = useDispatch();
  const { academycontentDetails } = useSelector((state) => ({
    academycontentDetails: state.content.academycontentDetails,
  }));

  const studentCourseId = studentCourses?.studentCourses?.[0]?._id;
  const contentId = academycontentDetails?.content?._id;

  const [numPages, setNumPages] = useState(null);
  const [showNextPopup, setShowNextPopup] = useState(false);
  const [timer, setTimer] = useState(5); // Timer state

  console.log(numPages); // do not remove

  const onDocumentLoadSuccess = ({ Pages }) => {
    setNumPages(Pages);
  };

  const handleCompletedContent = () => {
    const currentContent = academycontentDetails?.content;
    if (!currentContent) return;

    const isSubContent = currentContent?.is_sub_content;
    const mainContentId = currentContent?.main_content?._id;

    const handleSubcontentCompletion = () => {
      // Always dispatch subcontent ID first
      dispatch(
        createCompletedStudentCourseContent({
          studentCourseId,
          state: { completed_contents: [{ content: contentId }] },
          dispatch,
        })
      );

      // Check if all subcontents are now completed
      const parentContent = academyContentsAll?.contents?.find(
        (c) => c.mainContent._id === mainContentId
      );

      if (parentContent) {
        const subIds = parentContent.subContents.map((sub) => sub._id);
        const allCompleted = subIds.every(
          (subId) =>
            studentCourses?.studentCourses?.[0]?.completed_contents?.some(
              (c) => c.content._id === subId
            ) || subId === contentId // Include current subcontent
        );

        // Dispatch main content if all subs completed
        if (allCompleted) {
          dispatch(
            createCompletedStudentCourseContent({
              studentCourseId,
              state: { completed_contents: [{ content: mainContentId }] },
              dispatch,
            })
          );
        }
      }
    };

    const handleMainContentCompletion = () => {
      const hasSubs =
        academyContentsAll?.contents?.find((c) => c.mainContent._id === contentId)?.subContents
          ?.length > 0;

      if (!hasSubs) {
        dispatch(
          createCompletedStudentCourseContent({
            studentCourseId,
            state: { completed_contents: [{ content: contentId }] },
            dispatch,
          })
        );
      }
    };

    if (isSubContent) {
      handleSubcontentCompletion();
    } else {
      handleMainContentCompletion();
    }
  };

  const handleVideoStateChange = (event) => {
    // Check if the video has ended
    if (event.data === 0) {
      handleCompletedContent();
      setShowNextPopup(true);
      setTimer(5); // Reset timer when popup is shown
    }
  };

  const handleClosePopup = () => {
    setShowNextPopup(false);
  };

  const handlePlayNext = () => {
    handleNext();
    setShowNextPopup(false);
  };

  // Timer effect
  // eslint-disable-next-line consistent-return
  useEffect(() => {
    if (showNextPopup && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);

      return () => clearInterval(interval);
    }
    if (timer === 0) {
      setShowNextPopup(false);
      handleNext();
    }
  }, [handleNext, showNextPopup, timer]);

  const pdfUrl =
    academycontentDetails?.content?.pdf_url?.length > 0 &&
    academycontentDetails?.content?.pdf_url[0]?.url;
  const trainingPdfUrl =
    academycontentDetails?.content?.training_pdf_url?.length > 0 &&
    academycontentDetails?.content?.training_pdf_url[0]?.url;

  const renderCompletionPopup = () => (
    <Box
      sx={{
        position: 'absolute',
        bottom: 20,
        left: 20,
        zIndex: 1000,
        backgroundColor: 'rgba(96, 96, 96, 0.9)',
        borderRadius: '8px',
        p: 2,
        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
        minHeight: '148.85px',
        maxWidth: '270px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Timer at the top-right */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <Box sx={{ flex: 1 }} /> {/* Push timer to the right */}
        <Typography
          sx={{
            color: 'white',
            fontWeight: 400,
            fontSize: '14px',
          }}
        >
          Up Next in {timer}
        </Typography>
      </Box>

      {/* Title below the timer */}
      <Typography
        sx={{
          color: 'white',
          fontWeight: 400,
          fontSize: '16px',
          mt: 1, // Adds space between timer and title
        }}
        gutterBottom
      >
        {getTitle()}
      </Typography>

      {/* Buttons at the bottom */}
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          onClick={handlePlayNext}
          sx={{
            height: '28px',
            width: '107px',
            borderRadius: '24px',
            textTransform: 'none',
            background: 'linear-gradient(45deg, #6b6b6b 30%, #9e9e9e 90%)',
            color: 'white',
            fontWeight: 'normal',
            '&:hover': {
              background: 'linear-gradient(45deg, #9e9e9e 30%, #6b6b6b 90%)',
            },
          }}
        >
          Play Next
        </Button>
        <Button
          variant="outlined"
          onClick={handleClosePopup}
          sx={{
            height: '28px',
            width: '107px',
            borderRadius: '24px',
            textTransform: 'none',
            background: 'linear-gradient(45deg, #6b6b6b 30%, #9e9e9e 90%)',
            color: 'white',
            fontWeight: 'normal',
            '&:hover': {
              background: 'linear-gradient(45deg, #9e9e9e 30%, #6b6b6b 90%)',
            },
          }}
        >
          Cancel
        </Button>
      </Stack>
    </Box>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'video':
        if (
          !academycontentDetails?.content?.is_youtube ||
          !academycontentDetails?.content?.video_url
        ) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <>
            <Box sx={{ position: 'relative' }}>
              {showNextPopup && renderCompletionPopup()}
              <Youtube
                link={academycontentDetails?.content?.video_url}
                onStateChange={handleVideoStateChange}
                controls={false}
              />
            </Box>
            <Box mb={5} mt={4}>
              {academycontentDetails?.content?.description && (
                <Typography alignItems="start" sx={{ color: '#637381' }}>
                  {parse(academycontentDetails?.content?.description)}
                  <Divider />
                </Typography>
              )}
            </Box>
          </>
        );

      case 'document':
        if (!academycontentDetails?.content?.is_pdf || !pdfUrl) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600, mb: 3 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={pdfUrl}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );

      case 'training':
        if (!trainingPdfUrl) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={trainingPdfUrl}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );

      default:
        return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
    }
  };

  return (
    <Container maxWidth="xl" disableGutters>
      <Stack sx={{ pt: '30px', width: '100%' }}>{renderContent()}</Stack>
    </Container>
  );
}

TabContent.propTypes = {
  activeTab: PropType.any,
  studentCourses: PropType.any,
  handleNext: PropType.any,
  getTitle: PropType.any,
  academyContentsAll: PropType.any,
  isMaincontentVideo: PropType.any,
};
