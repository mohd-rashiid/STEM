import { useState, useEffect } from 'react'; // Import useEffect
import PropType from 'prop-types';
import { pdfjs } from 'react-pdf';
import parse from 'html-react-parser';
import '@react-pdf-viewer/core/lib/styles/index.css';
// import { useDispatch, useSelector } from 'react-redux';
import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';

import { Box, Stack, Divider, Container, Typography } from '@mui/material';

// import { createCompletedStudentCourseContent } from 'src/server/api/student';

import Scrollbar from 'src/components/scrollbar';
import EmptyContent from 'src/components/empty-content/empty-content';

import Youtube from './youtube';

export default function TabContentSchool({
  activeTab,
  studentCourses,
  handleNext,
  getTitle,
  academyContentsAll,
  isMaincontentVideo,
  contentDetails,
}) {
  // const dispatch = useDispatch();
  //   const { academycontentDetails } = useSelector((state) => ({
  //     academycontentDetails: state.content.academycontentDetails,
  //   }));

  //   const studentCourseId = studentCourses?.studentCourses?.[0]?._id;
  //   const contentId = academycontentDetails?.content?._id;

  const [numPages, setNumPages] = useState(null);
  const [showNextPopup, setShowNextPopup] = useState(false);
  const [timer, setTimer] = useState(5); // Timer state

  console.log(numPages); // do not remove

  console.log('contentDetails', contentDetails); 
  
  const onDocumentLoadSuccess = ({ Pages }) => {
    setNumPages(Pages);
  };

  //   const handleCompletedContent = () => {
  //     const currentContent = academycontentDetails?.content;
  //     if (!currentContent) return;

  //     const completedContents = [];
  //     const isSubContent = currentContent.is_sub_content;
  //     const mainContentId = currentContent.main_content?._id;

  //     if (isSubContent) {
  //       // Always add current subcontent to completed
  //       completedContents.push({ content: contentId });

  //       // Find parent content
  //       const parentContent = academyContentsAll?.contents?.find(
  //         (c) => c.mainContent._id === mainContentId
  //       );

  //       if (parentContent) {
  //         const subIds = parentContent.subContents.map((sub) => sub._id);

  //         // Check if all subcontents are completed
  //         const allCompleted = subIds.every(
  //           (subId) =>
  //             completedContents.some((c) => c.content === subId) || // Current subcontent
  //             studentCourses?.studentCourses?.[0]?.completed_contents?.some(
  //               (c) => c.content._id === subId
  //             )
  //         );

  //         // Add main content if all subs completed
  //         if (allCompleted) {
  //           completedContents.push({ content: mainContentId });
  //         }
  //       }
  //     } else {
  //       // Handle main content
  //       const hasSubs =
  //         academyContentsAll?.contents?.find((c) => c.mainContent._id === contentId)?.subContents
  //           ?.length > 0;

  //       // Add main content only if no subs exist
  //       if (!hasSubs) {
  //         completedContents.push({ content: contentId });
  //       }
  //     }

  //     // Always call API if there's something to update
  //     if (completedContents.length > 0) {
  //       dispatch(
  //         createCompletedStudentCourseContent({
  //           studentCourseId,
  //           state: { completed_contents: completedContents },
  //           dispatch,
  //         })
  //       );
  //     }
  //   };

  // const handleVideoStateChange = (event) => {
  //   // Check if the video has ended
  //   if (event.data === 0) {
  //     // handleCompletedContent();
  //     setShowNextPopup(true);
  //     setTimer(5); // Reset timer when popup is shown
  //   }
  // };

  // const handleClosePopup = () => {
  //   setShowNextPopup(false);
  // };

  // const handlePlayNext = () => {
  //   handleNext();
  //   setShowNextPopup(false);
  // };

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

  const pdfUrl = contentDetails?.pdf_url?.length > 0 && contentDetails?.pdf_url[0]?.url;
  const trainingPdfUrl =
    contentDetails?.training_pdf_url?.length > 0 && contentDetails?.training_pdf_url[0]?.url;

  const renderContent = () => {
    switch (activeTab) {
      case 'video':
        if (!contentDetails?.is_youtube || !contentDetails?.video_url) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <>
            <Box sx={{ position: 'relative' }}>
              <Youtube
                link={contentDetails?.video_url}
                // onStateChange={handleVideoStateChange}
                controls={false}
              />
            </Box>
            <Box mb={5} mt={4}>
              {contentDetails?.description && (
                <Typography alignItems="start" sx={{ color: '#637381' }}>
                  {parse(contentDetails?.description)}
                  <Divider />
                </Typography>
              )}
            </Box>
          </>
        );

      case 'document':
        if (!contentDetails?.is_pdf || !pdfUrl) {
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

TabContentSchool.propTypes = {
  activeTab: PropType.any,
  studentCourses: PropType.any,
  handleNext: PropType.any,
  getTitle: PropType.any,
  academyContentsAll: PropType.any,
  isMaincontentVideo: PropType.any,
  contentDetails: PropType.any,
};
