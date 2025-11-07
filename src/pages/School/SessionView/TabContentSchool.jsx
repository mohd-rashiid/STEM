import { useState, useEffect } from 'react'; // Import useEffect
import PropType from 'prop-types';
import { pdfjs } from 'react-pdf';
import parse from 'html-react-parser';
import '@react-pdf-viewer/core/lib/styles/index.css';
import { useDispatch, useSelector } from 'react-redux';
import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';

import { Box, Stack, Button, Divider, Container, Typography } from '@mui/material';

import { createCompletedSchoolCourseContent } from 'src/server/api/school';

import Scrollbar from 'src/components/scrollbar';
import EmptyContent from 'src/components/empty-content/empty-content';

import Youtube from './youtube';

export default function TabContent({
  activeTab,
  schoolCourses,
  handleNext,
  getTitle,
  schoolContentsAll,
  isMaincontentVideo,
}) {
  const dispatch = useDispatch();
  const { schoolcontentDetails } = useSelector((state) => ({
    schoolcontentDetails: state.content.schoolcontentDetails,
  }));

  const schoolCourseId = schoolCourses?._id;

  const contentId = schoolcontentDetails?.content?._id;

  const [numPages, setNumPages] = useState(null);
  const [showNextPopup, setShowNextPopup] = useState(false);
  const [timer, setTimer] = useState(5); // Timer state

  console.log(numPages); // do not remove

  const onDocumentLoadSuccess = ({ Pages }) => {
    setNumPages(Pages);
  };

  const handleCompletedContent = () => {
    const currentContent = schoolcontentDetails?.content;
    if (!currentContent) return;

    const completedContents = [];
    const isSubContent = currentContent.is_sub_content;
    const mainContentId = currentContent.main_content?._id;

    if (isSubContent) {
      // Always add current subcontent to completed
      completedContents.push({ content: contentId });

      // Find parent content
      const parentContent = schoolcontentDetails?.contents?.find(
        (c) => c.mainContent._id === mainContentId
      );

      if (parentContent) {
        const subIds = parentContent.subContents.map((sub) => sub._id);

        // Check if all subcontents are completed
        const allCompleted = subIds.every(
          (subId) =>
            completedContents.some((c) => c.content === subId) || // Current subcontent
            schoolCourses?.completed_contents?.some((c) => c.content._id === subId)
        );

        // Add main content if all subs completed
        if (allCompleted) {
          completedContents.push({ content: mainContentId });
        }
      }
    } else {
      // Handle main content
      const hasSubs =
        schoolcontentDetails?.contents?.find((c) => c.mainContent._id === contentId)?.subContents
          ?.length > 0;

      // Add main content only if no subs exist
      if (!hasSubs) {
        completedContents.push({ content: contentId });
      }
    }

    // Always call API if there's something to update
    if (completedContents.length > 0) {
      dispatch(
        createCompletedSchoolCourseContent({
          schoolCourseId,
          state: { completed_contents: completedContents },
          dispatch,
        })
      );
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

  const trainerPPT =
    schoolcontentDetails?.content?.content_materials?.trainer_ppt?.document_url?.url &&
    schoolcontentDetails?.content?.content_materials?.trainer_ppt?.document_url?.url;
  const activityPdfUrl =
    schoolcontentDetails?.content?.content_materials?.activity_sheet?.document_url?.url &&
    schoolcontentDetails?.content?.content_materials?.activity_sheet?.document_url?.url;

  const studentMaterialPdfUrl =
    schoolcontentDetails?.content?.content_materials?.student_material?.document_url?.url &&
    schoolcontentDetails?.content?.content_materials?.student_material?.document_url?.url;

  const trainerMaterialPdfUrl =
    schoolcontentDetails?.content?.content_materials?.trainer_material?.document_url?.url &&
    schoolcontentDetails?.content?.content_materials?.trainer_material?.document_url?.url;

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
  const hasAcademyPlatform = (platforms) =>
    Array.isArray(platforms) && platforms.some((p) => p.type === 'SCHOOL');

  const renderContent = () => {
    switch (activeTab) {
      case 'video': {
        const video = schoolcontentDetails?.content?.content_materials?.video;
        if (!video?.video_id || !hasAcademyPlatform(video?.platforms)) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <>
            <Box sx={{ position: 'relative' }}>
              {showNextPopup && renderCompletionPopup()}
              <Youtube link={video.video_id} onStateChange={handleVideoStateChange} controls />
            </Box>
            <Box mb={5} mt={4}>
              {schoolcontentDetails?.content?.description && (
                <Typography alignItems="start" sx={{ color: '#637381' }}>
                  {parse(schoolcontentDetails?.content?.description)}
                  <Divider />
                </Typography>
              )}
            </Box>
          </>
        );
      }

      case 'trainerPPT': {
        const ppt = schoolcontentDetails?.content?.content_materials?.trainer_ppt;
        if (!ppt?.document_url?.url || !hasAcademyPlatform(ppt?.platforms)) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600, mb: 3 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={trainerPPT}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );
      }

      case 'activity_sheet': {
        const activity = schoolcontentDetails?.content?.content_materials?.activity_sheet;
        if (!activityPdfUrl || !hasAcademyPlatform(activity?.platforms)) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={activityPdfUrl}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );
      }

      case 'trainer_material': {
        const trainer = schoolcontentDetails?.content?.content_materials?.trainer_material;
        if (!trainerMaterialPdfUrl || !hasAcademyPlatform(trainer?.platforms)) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={trainerMaterialPdfUrl}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );
      }

      case 'student_material': {
        const student = schoolcontentDetails?.content?.content_materials?.student_material;
        if (!studentMaterialPdfUrl || !hasAcademyPlatform(student?.platforms)) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={studentMaterialPdfUrl}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );
      }

      default:
        return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
    }
  };

  return (
    <Container maxWidth="xl" disableGutters>
      <Stack sx={{ pt: '30px', width: '95%' }}>{renderContent()}</Stack>
    </Container>
  );
}

TabContent.propTypes = {
  activeTab: PropType.any,
  schoolCourses: PropType.any,
  handleNext: PropType.any,
  getTitle: PropType.any,
  schoolContentsAll: PropType.any,
  isMaincontentVideo: PropType.any,
};
